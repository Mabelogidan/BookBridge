/** 19000 -> "N19,000" (the deck writes naira as a plain N). */
export const naira = (n) => `N${Math.round(n).toLocaleString('en-US')}`

/** "good" -> "Good" */
export const cap = (s) => s.charAt(0).toUpperCase() + s.slice(1)

/** "Sunrise Primary School (demo)" -> "Sunrise Primary School" */
export const plainName = (name) => name.replace(/\s*\(demo\)\s*$/i, '')

// Impact per book passed on (see the impact assessment in the main README).
export const NAIRA_PER_BOOK = 6000
export const CO2_KG_PER_BOOK = 2.7
