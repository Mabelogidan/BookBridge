// BookFinder matching rule (see ../../sample-data/README-sample-data.md).
// For each book on the list: find copies with the same title that aren't in
// poor condition. Prefer copies at the child's own school, then the nearest.
// If there are none, the book is "Buy new".

const EARTH_RADIUS_KM = 6371
const rad = (deg) => (deg * Math.PI) / 180

/** Distance between two {lat, lng} points in km, to one decimal place. */
export function km(a, b) {
  const dLat = rad(b.lat - a.lat)
  const dLng = rad(b.lng - a.lng)
  const h =
    Math.sin(dLat / 2) ** 2 +
    Math.cos(rad(a.lat)) * Math.cos(rad(b.lat)) * Math.sin(dLng / 2) ** 2
  return Math.round(2 * EARTH_RADIUS_KM * Math.asin(Math.sqrt(h)) * 10) / 10
}

/**
 * Run BookFinder for a list of titles.
 * Locations are used only to work out distance. They are never returned.
 */
export function findBooks(titles, data) {
  const { schools, families, copies, demo_parent: parent } = data
  const books = data.book_list.books
  const schoolById = Object.fromEntries(schools.map((s) => [s.id, s]))
  const familyById = Object.fromEntries(families.map((f) => [f.id, f]))
  const holderPoint = (c) =>
    c.holder_type === 'school' ? schoolById[c.holder_id] : familyById[c.holder_id]
  const atOwnSchool = (c) =>
    c.holder_type === 'school' && c.holder_id === parent.school_id

  const items = titles.map((title) => {
    const book = books.find((b) => b.title === title)
    const price = book ? book.price : 0
    const matches = copies
      .filter((c) => c.title === title && c.condition !== 'poor' && holderPoint(c))
      .map((c) => ({ copy: c, own: atOwnSchool(c), distance: km(parent, holderPoint(c)) }))
      .sort((x, y) => Number(y.own) - Number(x.own) || x.distance - y.distance)

    if (matches.length === 0) {
      return { title, found: false, where: 'Buy new', price }
    }

    const best = matches[0]
    const c = best.copy
    const where = best.own
      ? "Your child's school"
      : c.holder_type === 'school'
        ? 'Nearby school'
        : 'Family nearby'
    const pickupSchool =
      c.holder_type === 'school'
        ? schoolById[c.holder_id]
        : schoolById[familyById[c.holder_id].school_id]
    return {
      title,
      found: true,
      where,
      distance_km: best.distance,
      condition: c.condition,
      years_left: c.years_left,
      pickup: `School office at ${pickupSchool.name}`,
      price_saved: price,
    }
  })

  const listTotal = items.reduce((sum, i) => sum + (i.found ? i.price_saved : i.price), 0)
  const toPay = items.reduce((sum, i) => sum + (i.found ? 0 : i.price), 0)
  return {
    items,
    found: items.filter((i) => i.found).length,
    total: items.length,
    listTotal,
    toPay,
    saved: listTotal - toPay,
  }
}

/** True when a full-list result matches expected_bookfinder_result in the data. */
export function matchesExpected(result, expected) {
  if (
    result.found !== expected.found ||
    result.total !== expected.total ||
    result.listTotal !== expected.list_total ||
    result.toPay !== expected.to_pay ||
    result.saved !== expected.saved
  ) {
    return false
  }
  return expected.items.every((e, i) => {
    const r = result.items[i]
    if (!r || r.title !== e.title || r.found !== e.found || r.where !== e.where) return false
    if (!e.found) return r.price === e.price
    return (
      r.distance_km === e.distance_km &&
      r.condition === e.condition &&
      r.pickup === e.pickup &&
      r.price_saved === e.price_saved
    )
  })
}
