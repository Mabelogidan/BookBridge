# BookBridge demo data (all made up)

Everything in these files is invented for the demo. The schools, families and people are fictional. Say so in the main README.

## Files

| File | What it is |
| --- | --- |
| `bookbridge_demo_data.json` | All the demo data the app needs, in one file |
| `copies.csv` | The same book copies as a spreadsheet, if that's easier to read |
| `demo_book_list.png` | A school book list to photograph in the demo (print it, or show it on a second screen and snap it) |
| `make_sample_data.py` | The script that builds the JSON. Run `python make_sample_data.py` to rebuild it after changes |

## What's inside the JSON

- **`schools`**: 5 made-up schools in Kaduna North, each with a rough location.
- **`families`**: 8 made-up families who have books to pass on, each linked to a school.
- **`demo_parent`**: Aisha Sani, whose son Musa is going into Primary 5 at Sunrise Primary School.
- **`book_list`**: Musa's 10 books, with prices adding up to **N62,000**, the same total as the real list in the deck.
- **`copies`**: every book available to pass on: title, who holds it (school or family), condition (good, fair or poor) and years of use left.
- **`expected_bookfinder_result`**: what BookFinder should show for Aisha. This lets you check the app gives the right answer:
  - **7 of 10 books found** (Computer Studies, Yoruba and Agricultural Science are not available nearby)
  - She pays **N19,000** instead of N62,000 and keeps **N43,000**
  - Each found book shows where it is ("Your child's school", "Family nearby" or "Nearby school"), the distance and the pickup point
- **`school_stock`**: data for the school screen. Sunrise Primary has 120 good, 85 fair and 20 poor copies of Mathematics 5, and expects 150 pupils next year.

## The two rules the app uses

**BookFinder matching.** For each book on the list, find copies with the same title that aren't in poor condition. Prefer copies at the child's own school, then the nearest. If there are none, mark the book "Buy new".

**Safe to hand out today.**
```
usable copies       = good + fair              = 120 + 85 = 205
keep for next year  = forecast pupils × 1.10   = 150 × 1.10 = 165
safe to hand out    = usable − keep            = 205 − 165 = 40
```
So the school screen shows: **"You can safely hand out 40 more maths books today."** That matches slide 10 of the deck.

## Privacy rule (judges may ask)

Never show a family's location to another parent. Only show the distance, and always say the pickup is at the school office.
