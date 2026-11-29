# BookBridge: find before you buy

**BookBridge is a web app that helps Nigerian families and schools pass used school books on to the next child, so parents spend less and more pupils get books.**

**Team ImpactX** · Ugochukwu · Mabel · Sowande
10Alytics Global Hackathon 2026 · Education track · SDG 12

**Live app:** https://bookbridge-nu.vercel.app
**Pitch deck (PDF):** [docs/BookBridge-Deck.pdf](docs/BookBridge-Deck.pdf)

---

## The problem
One Nigerian father was asked to pay **N62,000 (about US$45)** for a single child's books, many of them books another child had just finished with. In a Minna public school, one textbook had to be shared by **86 pupils**. The books exist, but they do not get passed on, and the poorest children fall out of school first.

## What the app does

**For parents: BookFinder ("find before you buy").** A parent photographs the school's book list. AI reads each title and checks it against Nigeria's approved list. BookFinder then looks for copies that already exist: spares in the school store, nearby families whose child just moved up a class, and nearby schools with extra copies. The parent buys only what is missing. In our demo, 7 of 10 books are found, so the parent pays about N19,000 instead of N62,000.

**For schools.** Teachers scan the government QR code on a book, AI rates its condition, and a forecast tells the head teacher how many books are safe to hand out today and still leave enough for next year. At the end of the year, books are collected and passed to the next class, and spares go to nearby schools that are short.

> All schools, families and book copies in the demo are **made-up sample data**.

## What already exists

- **SwapKitabu** (Kenya): book swaps between families.
- **Booktracks** (US): school book tracking.
- **Track-and-Trace / HOPE-EDU** (Nigeria): follows new books from the printer to the school.
- **BookMend** (Lagos): a second-hand book exchange and buy-back for secondary pupils, at walk-in hubs.

What BookBridge adds: it works through schools, matches a parent's whole book list in one photo, and tells a school how many books it can safely release.

## Roadmap

- **Now:** web app on any phone (BookFinder for parents, school screen for teachers). The school office can run BookFinder for parents without a phone.
- **Next:** WhatsApp. Parents forward the school's book list to the BookBridge WhatsApp number and get the matches back in the chat (WhatsApp Business Platform).
- **Then:** USSD for basic phones with no data, e.g. dial \*xyz#, enter the school code, reserve books, get a pickup code (via a provider such as Africa's Talking).
- **Pilot:** a real database (Supabase), sign-in through the child's school, and a pilot in Edo State.

## The three charts

**Chart A: Many children enrol in primary school, far fewer in secondary.**
![Chart A](charts/A_primary_to_secondary_drop.png)
In the 12 African countries with the biggest drop, net enrolment falls by roughly 45 to 75 points between primary and secondary school, for girls and boys alike. Nigeria has no secondary figure in this file.

Nigeria isn't on this chart, but World Bank figures show 90% gross enrolment in primary against 47% in secondary (2023), a drop of about 43 points.

**Chart B: Nigeria, the poorest fall out first.**
![Chart B](charts/B_nigeria_primary_completion.png)
In 2021, 73% of all Nigerian children finished primary school, against only 34% of the poorest 20%.

The newest survey (Nigeria DHS 2025) shows the gap is still there: only 14% of the poorest secondary-age children attend secondary school, against 78% of the richest. The deck uses these 2025 figures on slide 6.

**Chart C: Where the poorest children are left furthest behind.**
![Chart C](charts/C_poorest_gap_africa.png)
Nigeria has the third-biggest gap in Africa (about 39 points), behind Angola and Cameroon, which is why reusable books matter most for the poorest families.

The charts were built in Power BI from `powerbi/BookBridge_PowerBI_data.xlsx`

## Impact assessment

BookBridge creates impact in one simple way: **every book that is passed on is a book that doesn't need to be bought or printed again.** That saves families money and avoids the paper and carbon of printing a new copy.

### What one reused book saves

| Measure | Saving per book passed on | How we got it |
| --- | --- | --- |
| Money for a family | about N6,000 (about US$4.50) | One father's list for one child came to N62,000 for about 10 books ([Daily Trust, 2025](https://dailytrust.com/schools-resume-amid-biting-economy/)), so about N6,200 a book |
| Carbon | about 2.7 kg CO2e | A peer-reviewed study of a paperback book found 2.71 kg CO2e per copy from making the paper and printing it ([Wells et al., *Journal of Industrial Ecology*, 2012](https://ideas.repec.org/a/bla/inecol/v16y2012i2p212-222.html)) |

### What a pilot could save

These are **scenarios, not results**. The numbers depend on the assumptions shown, and the pilot is how we'd measure the real ones.

| Scenario | Assumptions | Books not reprinted | Carbon avoided | Money kept by families |
| --- | --- | --- | --- | --- |
| One school | 1,000 pupils, 10 books each, half passed on to the next class | 5,000 a year | about 13.5 tonnes CO2e | about N31 million (about US$22,500) |
| Nigeria's public schools | UBEC handed out about 129 million textbooks over five years (2010–2014), about 26 million a year ([Daily Trust](https://dailytrust.com/ubec-distributes-129m-textbooks-to-pupils/)). BookBridge keeps 1 in 10 of those in use one extra year | about 2.6 million a year | about 7,000 tonnes CO2e a year | Saved by government and donors, who could put the money into more books for schools that have none |

### What we would measure in the pilot

- **Books passed on:** copies handed from one child to the next, logged in the app
- **Share of each book list found nearby:** how much of a family's list BookFinder covers
- **Money saved per family:** naira not spent on new books
- **Book life:** how many years each copy stays in use, which is what the government's reuse policy needs
- **Carbon avoided:** books passed on × 2.7 kg CO2e

### Limits

- The carbon figure comes from one North American paperback study. Nigerian textbooks may be lighter or heavier, so treat 2.7 kg as an estimate.
- The N6,000 per book is an average from one real book list. Real prices vary by school, state and title.
- The national scenario uses UBEC's 2010–2014 figures, the most recent total we found.

## Pilot
We'd pilot in **Edo State**, which already runs a Book Recycle Programme and a sibling-reuse rule. BookBridge is the tool that makes that policy work at scale.

## Sources
- **Hackathon data:** four Our World in Data files in `data/hackathon/` (enrolment by gender, out-of-school children, learning-adjusted years of school, adult education share).
- **UNESCO Institute for Statistics (UIS):** completion rates by country and by wealth group. Downloaded 28 November 2026 (see `data/README.md` and `scripts/`).
- **World Bank:** World Development Indicators and Human Capital data (same download).
- **News and research articles:**

| Fact | Source |
|---|---|
| N62,000 book list for one child | [Daily Trust, Sept 2025](https://dailytrust.com/schools-resume-amid-biting-economy/) |
| Lagos private schools: books add N60,000 to N150,000 per child per term | [The Guardian Nigeria, citing TechCabal, 2025](https://guardian.ng/?p=2725106) |
| About 35% of surveyed Lagos mothers moved children to public schools over cost | [The Guardian Nigeria, citing LagosMums, 2025](https://guardian.ng/?p=2676873) |
| A mother had to rebuy a book her daughter had just used | [Legit.ng, 2025](https://www.legit.ng/people/1672276-nigerian-mother-insists-private-schools-selling-textbooks-workbooks-inside) |
| One textbook for 86 pupils in Minna | [Daily Trust](https://dailytrust.com/poor-facilities-overpopulation-hinder-learning-in-minna-public-schools) |
| Kaduna survey of 60 schools: poor storage wears books out early | [Leadership, PLANE survey](https://leadership.ng/?p=374511) |
| UBEC official warned schools not to keep new books in libraries | [Gazette, Feb 2026](https://gazettengr.com/?p=449933) |
| Sierra Leone: storerooms full of books while pupils shared copies | [World Bank, Sabarwal, Evans and Marshak, 2014](https://openknowledge.worldbank.org/entities/publication/c2a39768-5c03-5692-8a0d-108ba16a0735) |
| Africa: about 1 reading book per 2 pupils, 1 maths book per 3 | [UNESCO Institute for Statistics, c. 2016](https://webarchive.unesco.org/web/20160802144606/http://www.uis.unesco.org/Education/Documents/africa-regional-education-data-presentation-en.pdf) |
| Cameroon: 12 pupils per book (2016) to 3 books per 2 pupils (2023) | [World Bank, 2024](https://www.worldbank.org/en/results/2024/02/01/turning-pages-transforming-lives-cameroon-textbook-revolution) |
| Nigeria 2026 policy: books built to last 4 to 6 years and kept in use for at least 3; QR code on every approved title | Federal Ministry of Information, Jan and Sept 2026: [policy announcement](https://fmino.gov.ng/fg-moves-to-cut-education-costs-promote-sustainability-with-reusable-textbook-policy/), [approved textbook list](https://fmino.gov.ng/fme-releases-final-2026-2028-ranked-and-approved-textbooks/); [Nairametrics, Jan 2026](https://nairametrics.com/2026/01/20/fg-inaugurates-committee-on-textbook-reforms-sets-3-year-minimum-usage/) |
| National Track-and-Trace system (HOPE-EDU) | [Vanguard via AllAfrica, Aug 2026](https://allafrica.com/stories/202608240143.html) |

### More evidence on books in Nigeria

| Fact | Source |
| --- | --- |
| In public primary schools, only 29% of pupils have a maths textbook and 34% an English textbook (2013) | [World Bank policy note, citing the Service Delivery Indicators survey](https://documents1.worldbank.org/curated/en/546911594290163353/pdf/Policy-Note.pdf) |
| Kwara: 2 pupils share each core textbook in primary, and 5 to 8 in junior secondary (2022 audit data) | [Kwara State Basic Education Strategic Plan 2024–2027](https://mof.kw.gov.ng/wp-content/uploads/KWSMTBESP-2024-2027.pdf) |
| Books and supplies are a family's biggest school cost after fees: N3,114 a year in primary, N5,718 in junior secondary, more than uniforms or food (2015) | [NEDS 2015, cited by Akinmoladun, University of Ibadan](https://journals.ui.edu.ng/index.php/ajem/article/download/714/638/2054) |
| Cost is the top reason children drop out: 26% overall, 49% in private schools (2015) | [CSEA, citing NEDS 2015](https://cseaafrica.org/images/posts/8562447195884934.pdf) |
| Nigeria, 2025: 14% of the poorest secondary-age children attend secondary school, against 78% of the richest (primary: 23% vs 70%) | [Nigeria DHS 2025, via the DHS Program API](https://api.dhsprogram.com/rest/dhs/data?countryIds=NG&indicatorIds=ED_NARP_B_BTH,ED_NARS_B_BTH&breakdown=all&surveyYearStart=2024&f=html) |
| Edo: a warehouse of federal textbooks was held back from schools for political reasons, then handed out in December 2024 | [Vanguard, Dec 2024](https://www.vanguardngr.com/?p=2533832) |
| Edo runs a Book Recycle Programme and requires younger siblings to use their older siblings' approved textbooks | [Vanguard](https://www.vanguardngr.com/?p=2707311), [AllAfrica, Aug 2025](https://allafrica.com/stories/202508250481.html) |
| Every approved 2026–2028 textbook carries a unique QR tracking code (phase 1: Primary 1 and 4, JSS 1, SS 1) | [Vanguard, Sept 2026](https://www.vanguardngr.com/2026/09/fg-tightens-textbook-control-with-qr-codes-releases-2026-2028-approved-list/) |
| Schools keep textbooks in storage for fear of damage; some countries lose 50% of books a year to poor storage and use; making books last 3 years instead of 1 cuts the yearly cost per pupil by over two-thirds | [UNESCO GEM Report, Every Child Should Have a Textbook, 2016](https://unesdoc.unesco.org/ark:/48223/pf0000243321) |
| The government's target is one textbook per pupil in public schools | [Tribune](https://tribuneonlineng.com/ubec-holds-workshop-on-instructional-materials-provision/) |
| 47 million children are enrolled in basic education (2022 UBEC audit) | [Tribune, June 2023](https://tribuneonlineng.com/47-million-pupils-now-enrolled-for-basic-education-in-nigeria-ubec/) |
| Most public schools have no electricity: 65% of 74,280 public primary and junior secondary schools (UN, 2017) | [ThisDay, July 2017](https://www.thisdaylive.com/2017/07/19/65-of-nigerian-schools-lack-electricity/) |
| Primary core textbooks cost about N1,250–4,450 each at publisher prices (2025/26) | [University Press PLC price list](https://universitypressplc.com/wp-content/uploads/2025/08/UNIVERSITY-PRESS-PLC-2025-2026-PRICE-LIST-WEF-01-08-2025.pdf) |
| Only about 34% of Nigerian adults use a smartphone as their main phone (62% urban, 28% rural) | [M-KOPA, citing Global Findex 2025 and GSMA](https://www.m-kopa.com/blog/smartphone-penetration-rates-across-kenya-nigeria-ghana-uganda-and-south-africa) |
| Losses in school storage and books not being used are a bigger problem than printing costs | Tony Read, *Where Have All the Textbooks Gone?*, World Bank, 2015 |

## Limits
- The app runs on **made-up demo data**. A real pilot needs real school and family data.
- Charts B and C use **2021** for Nigeria because that is the latest year with a poorest-20% figure. Nigeria's all-children completion rate reached about 77% in 2024, but no newer poorest-20% figure exists.
- Chart C compares countries using the latest year each has (2011 to 2024), so years differ.
- Chart A: Nigeria has no secondary enrolment figure in the hackathon file. The chart uses each country's latest year since 2005.
- Completion rates (UNESCO) and enrolment rates (hackathon file) measure different things and should not be compared with each other.

## Repository layout
```
app/              the BookBridge app (Sowande)
app/sample-data/  made-up demo data for the app (see README-sample-data.md)
charts/           the three charts (A, B, C)
data/             hackathon files, UNESCO and World Bank data (see data/README.md)
docs/             pitch deck and project proposal (PDF)
notebooks/        analysis notebook: data cleaning, EDA and the numbers behind the three charts
powerbi/          Power BI file and the data behind the charts
scripts/          Python scripts that download and merge the UNESCO and World Bank data
```

## Run the analysis
The notebook needs Python 3.10 or newer. With [uv](https://docs.astral.sh/uv/):
```bash
uv run --with-requirements requirements.txt jupyter lab notebooks/bookbridge_analysis.ipynb
```
Or with pip:
```bash
pip install -r requirements.txt
jupyter lab notebooks/bookbridge_analysis.ipynb
```
To refresh the data, run the `fetch_*.py` scripts in `scripts/` to download the raw files, then `build_panel.py` and `merge_sources.py` to rebuild `data/processed/`.

**Run or deploy the app:** see [app/README.md](app/README.md). To run it locally: `cd app`, `npm install`, `npm run dev`. It is deployed on Vercel with the root directory set to `app`, and needs no API keys.

## Team
**Ugochukwu** (pitch and lead) · **Mabel** (data and repository) · **Sowande** (app and demo)
