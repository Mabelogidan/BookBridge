# BookBridge: find before you buy

**BookBridge is a web app that helps Nigerian families and schools pass used school books on to the next child, so parents spend less and more pupils get books.**

**Team ImpactX** · Ugochukwu · Mabel · Sowande
10Alytics Global Hackathon 2026 · Education track · SDG 12

**Live app:** ⚠️ FILL: paste Sowande's app link here
**Pitch deck (PDF):** [docs/BookBridge-Deck.pdf](docs/BookBridge-Deck.pdf)

---

## The problem
One Nigerian father was asked to pay **N62,000 (about US$45)** for a single child's books, many of them books another child had just finished with. In a Minna public school, one textbook had to be shared by **86 pupils**. The books exist, but they do not get passed on, and the poorest children fall out of school first.

## What the app does

**For parents: BookFinder ("find before you buy").** A parent photographs the school's book list. AI reads each title and checks it against Nigeria's approved list. BookFinder then looks for copies that already exist: spares in the school store, nearby families whose child just moved up a class, and nearby schools with extra copies. The parent buys only what is missing. In our demo, 7 of 10 books are found, so the parent pays about N19,000 instead of N62,000.

**For schools.** Teachers scan the government QR code on a book, AI rates its condition, and a forecast tells the head teacher how many books are safe to hand out today and still leave enough for next year. At the end of the year, books are collected and passed to the next class, and spares go to nearby schools that are short.

> All schools, families and book copies in the demo are **made-up sample data**.

## The three charts

**Chart A: Many children enrol in primary school, far fewer in secondary.**
![Chart A](charts/A_primary_to_secondary_drop.png)
In the 12 African countries with the biggest drop, net enrolment falls by roughly 45 to 75 points between primary and secondary school, for girls and boys alike. Nigeria has no secondary figure in this file.

**Chart B: Nigeria, the poorest fall out first.**
![Chart B](charts/B_nigeria_primary_completion.png)
In 2021, 73% of all Nigerian children finished primary school, against only 34% of the poorest 20%.

**Chart C: Where the poorest children are left furthest behind.**
![Chart C](charts/C_poorest_gap_africa.png)
Nigeria has the third-biggest gap in Africa (about 39 points), behind Angola and Cameroon, which is why reusable books matter most for the poorest families.

The charts were built in Power BI from `powerbi/BookBridge_PowerBI_data.xlsx`. `scripts/make_charts.py` rebuilds the same charts in Python.

## Sources
- **Hackathon data:** four Our World in Data files in `data/hackathon/` (enrolment by gender, out-of-school children, learning-adjusted years of school, adult education share).
- **UNESCO Institute for Statistics (UIS):** completion rates by country and by wealth group. Downloaded 28 November 2026 (see `data/README.md` and `scripts/`).
- **World Bank:** World Development Indicators and Human Capital data (same download).
- **News and research articles:**

| Fact | Source |
|---|---|
| N62,000 book list for one child | Daily Trust via AllAfrica, Sept 2025 |
| Lagos private schools: books add N60,000 to N150,000 per child per term | The Guardian Nigeria, citing TechCabal, 2025 |
| About 35% of surveyed Lagos mothers moved children to public schools over cost | The Guardian Nigeria, citing LagosMums, 2025 |
| A mother had to rebuy a book her daughter had just used | Legit.ng, 2025 |
| One textbook for 86 pupils in Minna | Daily Trust |
| Many Nigerian schools have 1 book for every 4 pupils (commentary) | AllAfrica, Sept 2025 |
| Kaduna survey of 60 schools: poor storage wears books out early | Leadership, PLANE survey |
| UBEC official warned schools not to keep new books in libraries | Gazette, Feb 2026 |
| Sierra Leone: storerooms full of books while pupils shared copies | World Bank, Sabarwal, Evans and Marshak, 2014 |
| Africa: about 1 reading book per 2 pupils, 1 maths book per 3 | UNESCO Institute for Statistics, c. 2016 |
| Cameroon: 12 pupils per book (2016) to 3 books per 2 pupils (2023) | World Bank, 2024 |
| Nigeria 2026 policy: books last 4 to 6 years, QR code on every approved title | Federal Ministry of Information, Jan and Sept 2026 |
| National Track-and-Trace system (HOPE-EDU) | Vanguard via AllAfrica, Aug 2026 |

⚠️ FILL (Mabel): add the web link next to each article above.

## Limits
- The app runs on **made-up demo data**. A real pilot needs real school and family data.
- Charts B and C use **2021** for Nigeria because that is the latest year with a poorest-20% figure. Nigeria's all-children completion rate reached about 77% in 2024, but no newer poorest-20% figure exists.
- Chart C compares countries using the latest year each has (2011 to 2024), so years differ.
- Chart A: Nigeria has no secondary enrolment figure in the hackathon file. The chart uses each country's latest year since 2005.
- Completion rates (UNESCO) and enrolment rates (hackathon file) measure different things and should not be compared with each other.

## Repository layout
```
app/        the BookBridge app (Sowande)
charts/     the three charts (A, B, C)
data/       hackathon files, UNESCO and World Bank data (see data/README.md)
docs/       pitch deck PDF
powerbi/    Power BI file and the data behind the charts
scripts/    data download scripts and make_charts.py
```

## Team
**Ugochukwu** (pitch and lead) · **Mabel** (data and repository) · **Sowande** (app and demo)
