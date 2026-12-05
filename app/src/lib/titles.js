import Fuse from 'fuse.js'

// Turn the raw text read from a book-list photo into titles from the school's
// list. Each line is cleaned (numbering, dot leaders and prices removed), then
// the start of the line is matched to the closest known title, so stray marks
// after the title (misread dots, a smudged price) don't stop a match. Lines
// that match nothing (the school name, the total, a footnote) are dropped.

const MAX_SCORE = 0.34 // Fuse score: 0 is a perfect match, 1 is no match

export function cleanLine(line) {
  return line
    .replace(/\s*(?:\.\s*){3,}.*$/, '') // dot leaders and whatever follows them
    .replace(/[|_~=*•·]+/g, ' ')
    .replace(/^\s*\d{1,2}\s*[.):-]\s*/, '') // "1." or "10)" at the start
    .replace(/\s[N₦#]\s?[\dGOSB,]*[,. ][\dGOSB]{3}\W*$/i, '') // a price at the end, even a smudged one (N8,500, NG,000)
    .replace(/\s+/g, ' ')
    .trim()
}

const numbers = (s) => s.match(/\d+/g) || []

export function matchTitles(text, knownTitles) {
  const fuse = new Fuse(knownTitles, {
    includeScore: true,
    threshold: 0.4,
    ignoreLocation: true,
    minMatchCharLength: 3,
  })
  const seen = new Set()
  const out = []
  for (const raw of text.split(/\r?\n/)) {
    const line = cleanLine(raw)
    if (line.replace(/[^a-z]/gi, '').length < 4) continue
    const words = line.split(' ')
    let pick = null
    // Try the whole line, then its first 1, 2, 3... words.
    const candidates = [line, ...words.slice(0, 8).map((_, i) => words.slice(0, i + 1).join(' '))]
    for (const cand of candidates) {
      const [best] = fuse.search(cand)
      if (!best || best.score > MAX_SCORE) continue
      // A real title is about as long as the text it matches.
      if (cand.length > best.item.length * 1.8) continue
      // The class number must be there and agree ("Mathematics 4" is not "Mathematics 5").
      const want = numbers(best.item)
      const have = numbers(cand)
      if (want.length && !want.every((n) => have.includes(n))) continue
      if (have.some((n) => !want.includes(n))) continue
      if (!pick || best.score < pick.score) pick = best
    }
    if (!pick || seen.has(pick.item)) continue
    seen.add(pick.item)
    out.push(pick.item)
  }
  return out
}
