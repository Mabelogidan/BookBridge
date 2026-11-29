// "Safe to hand out today" rule (see ../../sample-data/README-sample-data.md).
//   usable copies      = good + fair
//   keep for next year = forecast pupils x (1 + reserve), rounded up
//   safe to hand out   = usable - keep

export function safeToHandOut(stock) {
  const { good, fair, poor } = stock.copies
  const usable = good + fair
  // Work in thousandths so 150 x 1.10 is exactly 165, not 165.00000000000003.
  const keep = Math.ceil(
    Math.round(stock.pupils_next_year_forecast * (1 + stock.reserve_share) * 1000) / 1000,
  )
  return { good, fair, poor, usable, keep, safe: Math.max(0, usable - keep) }
}

/** Years of use left for a teacher's condition rating. */
export const YEARS_LEFT = { good: 3, fair: 2, poor: 1 }
