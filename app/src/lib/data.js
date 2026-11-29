// All demo data is made up. See ../../sample-data/README-sample-data.md.
import data from '../../sample-data/bookbridge_demo_data.json'
import { plainName } from './format.js'

export default data

export const parent = data.demo_parent
export const books = data.book_list.books
export const bookTitles = books.map((b) => b.title)
export const parentSchool = data.schools.find((s) => s.id === parent.school_id)
export const parentSchoolName = plainName(parentSchool.name)

export const stock = data.school_stock
export const stockSchoolName = plainName(
  data.schools.find((s) => s.id === stock.school_id).name,
)

// Every title a teacher could scan: the class list plus anything already logged.
export const scanTitles = [...new Set([...bookTitles, ...data.copies.map((c) => c.title)])]

// Demo QR codes hold "BOOKBRIDGE-DEMO:<copy id>".
export const QR_PREFIX = 'BOOKBRIDGE-DEMO:'
export const copyById = Object.fromEntries(data.copies.map((c) => [c.copy_id, c]))
