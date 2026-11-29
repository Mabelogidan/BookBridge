// Checks that the app's two rules give the numbers the demo data expects.
// Run with: npm run check
import { readFileSync } from 'node:fs'
import { findBooks, matchesExpected } from '../src/lib/bookfinder.js'
import { safeToHandOut } from '../src/lib/school.js'

const data = JSON.parse(
  readFileSync(new URL('../sample-data/bookbridge_demo_data.json', import.meta.url), 'utf8'),
)

let failed = false
const check = (label, ok, detail = '') => {
  console.log(`${ok ? 'ok  ' : 'FAIL'} ${label}${detail ? `: ${detail}` : ''}`)
  if (!ok) failed = true
}

const titles = data.book_list.books.map((b) => b.title)
const result = findBooks(titles, data)
const expected = data.expected_bookfinder_result
check(
  'BookFinder matches expected_bookfinder_result',
  matchesExpected(result, expected),
  `${result.found} of ${result.total} found, pay ${result.toPay}, keep ${result.saved}`,
)

const s = safeToHandOut(data.school_stock)
check(
  'Safe to hand out matches school_stock',
  s.safe === data.school_stock.safe_to_hand_out_today &&
    s.keep === data.school_stock.keep_for_next_year,
  `${s.usable} usable, keep ${s.keep}, safe ${s.safe}`,
)

const leak = result.items.some((i) => 'lat' in i || 'lng' in i)
check('No locations in BookFinder results', !leak)

process.exit(failed ? 1 : 0)
