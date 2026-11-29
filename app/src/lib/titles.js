import Fuse from 'fuse.js'

// Turn the raw text read from a book-list photo into titles from the school's
// list. Each line is cleaned (numbering and prices removed), then matched to
// the closest known title. Lines that match nothing (the school name, the
// total, a footnote) are dropped.

const MAX_SCORE = 0.34 // Fuse score: 0 is a perfect match, 1 is no match

export function cleanLine(line) {
  return line
    .replace(/[|_~=*•·]+/g, ' ')
    .replace(/^\s*\d{1,2}\s*[.):-]\s*/, '') // "1." or "10)" at the start
    .replace(/[N₦#]\s?\d[\d,. ]*\s*$/i, '') // a price at the end
    .replace(/\s+/g, ' ')
    .trim()
}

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
    const [best] = fuse.search(line)
    if (!best || best.score > MAX_SCORE) continue
    // A real title line is about as long as the title it matches.
    if (line.length > best.item.length * 1.8) continue
    if (seen.has(best.item)) continue
    seen.add(best.item)
    out.push(best.item)
  }
  return out
}
