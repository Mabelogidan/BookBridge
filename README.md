# BookBridge: find before you buy

**Before you buy a school book, check if one is already sitting nearby. BookBridge helps Nigerian parents and schools pass used books on to the next child.**

**Team ImpactX:** Ugochukwu · Mabel · Sowande<br>
10Alytics Global Hackathon 2026 · Education track · SDG 12 (responsible consumption)

**[Try the live app →](https://bookbridge-nu.vercel.app)** · [Pitch deck (PDF)](docs/BookBridge-Deck.pdf) · [Project proposal (PDF)](docs/BookBridge-Project-Proposal.pdf)

![Four screens of the BookBridge app: the home screen, snapping a book list, the result showing 7 of 10 books found nearby, and the school screen showing 40 books safe to hand out](docs/images/app-screens.png)

---

## In a nutshell

Every new school year, Nigerian parents get a list of books to buy. For one child, that list can run to tens of thousands of Naira.

The thing is, a lot of those books already exist. One might be on a shelf at home. Another might be with the family down the road whose child just moved up a class. Some might be locked in the school storeroom. Nobody can see them, so parents buy new, and the old copies go to waste.

BookBridge puts those books where people can see them. A parent snaps the book list, and the app shows what's already nearby. A school sees how many books it can safely hand out, and passes them on at the end of the year.

Below is how we got here: the problem, what the numbers say, what we built and what it could change.

---

## 1. It starts with a book list

In 2025, a Nigerian father told Daily Trust that the book list for **one child** came to **N62,000 (about US$45)**. Plenty of the books on it were ones another child had only just finished with.

That's not unusual. After school fees, books are the biggest school cost Nigerian families face, more than uniforms or food. And when parents take a child out of school, cost is the reason they give most often.

## 2. Paying doesn't even mean every child gets a book

You'd hope public schools would fill the gap. They don't. A teacher in Minna told Daily Trust she has **one textbook for 86 pupils**. She buys extra copies with her own money.

Zoom out and it's the same picture:

![Picture a class of 100 pupils in a Nigerian public primary school: 34 have an English textbook and 29 have a maths textbook](charts/1_textbooks_per_pupil.png)

The government wants one textbook for every pupil. The last national survey found about one in three.

## 3. The poorest kids are the first to drop out

Books, uniforms and exam fees add up, and the poorest families are the first to give up. Nigeria's newest household survey, from 2025, shows just how big the gap is:

![Out of every 100 Nigerian teenagers, how many are in secondary school: 14 from the poorest homes, rising to 78 from the richest](charts/2_poorest_shut_out_nigeria.png)

Only **1 in 7** teenagers from the poorest homes is in secondary school. From the richest homes, it's nearly **8 in 10**.

It starts earlier than that, too. Even in primary school, the gap between Nigeria's poorest children and everyone else is one of the widest in Africa:

![The 10 African countries with the widest gap between all children and the poorest in finishing primary school. Nigeria is third: 73% against 34%](charts/3_poorest_gap_africa.png)

And it's a pattern right across the continent. The hackathon's own data shows most children start primary school, but far fewer make it to secondary:

![Children in primary against secondary school in the 10 African countries with the steepest drop. In Mozambique, 92% are in primary but only 19% in secondary](charts/4_primary_to_secondary_drop.png)

Nigeria isn't on that last chart because the hackathon file has no secondary figure for it. The World Bank's numbers point the same way: about 90% gross enrollment in primary, against 47% in secondary (2023).

## 4. The books exist. They just don't get passed on.

This is the part that surprised us. It isn't only that there aren't enough books. It's that the books we already have get wasted:

- **Thrown away.** Some books are printed to be written in, so nobody can use them again.
- **Worn out.** A survey of 60 schools in Kaduna found books falling apart early because they're stored badly.
- **Locked away.** Schools hold new books back for fear they'll get damaged. In 2026, a UBEC official had to tell schools to stop keeping new books in libraries. In Edo, a warehouse of federal textbooks was held back from schools until December 2024.

Families already hand books down from older to younger siblings. A lot of us grew up with our big brother's or sister's books. But it stops at the front door. If your child is the eldest, you buy new, even when the child next door has just finished with the same book.

And the timing couldn't be better. In 2026, the government said approved textbooks must be **built to last four to six years and stay in use for at least three**, and every approved book now has a **QR code**. The rule is there. What's missing is an easy way to keep books moving.

## 5. So we built BookBridge

There are two sides to it: one for parents and one for schools.

**For parents, there's BookFinder.** Take a photo of the school's book list. The app reads each title right there in the browser, then looks for copies that already exist: first at your child's school, then with families nearby whose child just moved up, then at nearby schools with spares. You reserve what it finds, collect it from the school office, and only buy what's left.

**For schools, it's about knowing what you can give out.** A teacher scans the QR code on a book and marks it good, fair or poor. The app works out how many books are **safe to hand out today** while still keeping enough for next year's class. At the end of the year, one tap passes the books on to the next class.

Here's what that looks like for one family in our demo:

![She paid N19,000, not N62,000. Aisha snapped her son's book list of 10 books. 7 worth N43,000 were already nearby, so she only had to buy 3](charts/5_bookfinder_demo.png)

**A few things we decided on purpose:**

- **No addresses, ever.** The app never shows where a family lives, only how far away the book is. Pickup is always at the school office.
- **The teacher judges the condition.** We don't pretend an algorithm can tell how worn a book is. The teacher picks the rating.
- **Everything goes through the school.** Schools already hand out books and know the families, so nobody is trading with strangers.

> Every school, family and book in the demo is **made up**.

## 6. Try it yourself (two minutes)

Open **[bookbridge-nu.vercel.app](https://bookbridge-nu.vercel.app)** on your phone, or make your browser window narrow.

1. Tap **I'm a parent**, then **Use sample list**. (Or snap the [sample book list](app/sample-data/demo_book_list.png) with your camera.)
2. Tap **Find these books**. You'll see **7 of 10 found**: pay N19,000, not N62,000.
3. Go back and tap **I'm a school**. The big number says **40 books are safe to hand out today**.
4. Tap **Scan a book**, give it a rating, then try **Pass books to the next class**.

There's a fuller walkthrough in [app/README.md](app/README.md).

## 7. What it could change

It comes down to one idea: **every book that gets passed on is a book nobody has to buy or print again.**

| Every book passed on | Roughly | Where the number comes from |
| --- | --- | --- |
| Money a family keeps | **N6,000 (US$4.50)** | The real N62,000 list covered about 10 books, so about N6,200 a book ([Daily Trust, 2025](https://dailytrust.com/schools-resume-amid-biting-economy/)) |
| Carbon not released | **at least 2.7 kg CO2e** | The lowest of three estimates we found: 2.7 kg for a paperback ([Wells et al., *Journal of Industrial Ecology*, 2012](https://ideas.repec.org/a/bla/inecol/v16y2012i2p212-222.html)), about 3 kg for the average US book ([US book industry report, via Book Riot](https://bookriot.com/carbon-footprint-of-publishing/)) and about 5.8 kg for a college textbook ([Boise State researchers, via The Chronicle of Higher Education](https://www.chronicle.com/article/Can-E-Textbooks-Help-Save-the/134680/)) |

Here's what that could add up to. These are **scenarios, not results**. A pilot is how we'd find the real numbers.

| Scenario | What we assumed | Books not reprinted | Carbon avoided | Money saved |
| --- | --- | --- | --- | --- |
| One school | 1,000 pupils, 10 books each, half passed on to the next class | 5,000 a year | about 13.5 tonnes CO2e | about N31 million (US$22,500), kept by families |
| Nigeria's basic schools | 47 million children are enrolled in basic education ([UBEC's 2022 audit, via Tribune](https://tribuneonlineng.com/47-million-pupils-now-enrolled-for-basic-education-in-nigeria-ubec/)). Just 1 in 10 of them gets one book passed on each year | about 4.7 million a year | about 12,700 tonnes CO2e a year | about N7 billion to N23 billion, at N1,500 to N5,000 a book |

New books keep arriving, too. In April 2026, UBEC said it had supplied over seven million core textbooks to pupils across the country ([Gazette](https://gazettengr.com/?p=463160)). Every one of those that gets passed on, instead of sitting on a shelf, goes further.

The long-term win is bigger still. UNESCO estimates that if a textbook lasts three years instead of one, its yearly cost per pupil falls by more than two-thirds.

**In a pilot, we'd measure:** how many books get passed on, how much of each book list is found nearby, how much each family saves, how many years each copy stays in use (the number the government's policy cares about), and the carbon avoided (books passed on × 2.7 kg, our lowest estimate).

**How sure are we?**

- **Carbon:** we use 2.7 kg because it's the lowest of the three estimates, so the real saving per textbook is probably higher. None of the studies is African, though, and a Nigerian study would make this firmer.
- **Money:** the N6,000 comes from one real list in 2025. In 2026, Leadership's own market checks put locally made primary textbooks at N1,500 to N5,000 a copy, and some private-school book packages at N60,000 to N80,000 or more ([Leadership, 2026](https://leadership.ng/?p=664921)). So the saving per book is smaller for public-school families and bigger for private ones. That's why the national scenario uses N1,500 to N5,000.
- **The national scenario** uses UBEC's 2022 audit, the latest national pupil count we found.

## 8. Who else is working on this

- **BookMend** (Lagos) runs walk-in hubs where secondary pupils swap and sell back used books.
- **SwapKitabu** (Kenya) helps families swap books.
- **Booktracks** (US) helps schools keep track of their books.
- **Track-and-Trace / HOPE-EDU** (Nigeria) follows new books from the printer to the school.

**What BookBridge adds:** it works through schools, it matches a parent's whole book list from a single photo, and it tells a school how many books it can safely let go. In a way, it picks up where Track-and-Trace stops, once the book reaches the school.

## 9. What's next

- **Today:** a web app that runs on any phone. Parents without a smartphone can ask the school office to run BookFinder for them.
- **Next, WhatsApp.** Parents forward the book list to a BookBridge WhatsApp number and get the matches back in the chat.
- **After that, USSD** for basic phones with no data. Dial a short code, enter the school code, reserve your books and get a pickup code. Only about a third of Nigerian adults use a smartphone as their main phone, so this one matters.
- **A pilot in Edo State.** Edo already runs a Book Recycle Program and asks younger siblings to use their older siblings' books. BookBridge takes that idea beyond the family. For the pilot we'd add a real database and sign-in through the child's school.

## 10. How we worked with the data

We wanted anyone to be able to check every number in this README and the deck. Here's the trail:

| Step | Where | What it does |
| --- | --- | --- |
| Get the data | [`scripts/fetch_unesco.py`](scripts/fetch_unesco.py), [`scripts/fetch_worldbank.py`](scripts/fetch_worldbank.py) | Downloads completion rates, enrolment, spending and more from the UNESCO and World Bank public APIs |
| Clean and merge | [`scripts/build_panel.py`](scripts/build_panel.py), [`scripts/merge_sources.py`](scripts/merge_sources.py) | Stacks both sources with a `source` column, keeps the year next to every value, and builds one row per country |
| Explore | [`notebooks/bookbridge_analysis.ipynb`](notebooks/bookbridge_analysis.ipynb) | Checks the gaps in each file, cleans the hackathon data and works out the numbers behind each chart |
| Draw the charts | [`scripts/make_charts.py`](scripts/make_charts.py) | Redraws all five charts from the files in `data/`, in the same look as the deck and the app |
| Click around | [`powerbi/`](powerbi/) | Mabel's Power BI file and the data behind it |

**Where the data comes from:**

- **The hackathon dataset:** four Our World in Data files in [`data/hackathon/`](data/hackathon/). Chart 4 comes straight from `gender_edu_gap.csv`.
- **UNESCO Institute for Statistics:** completion rates, including for the poorest children (chart 3).
- **World Bank:** World Development Indicators and Human Capital data.
- **Nigeria Demographic and Health Survey 2025:** who's in school, by how well off the family is (chart 2). It's saved in [`data/raw/dhs/`](data/raw/dhs/).
- **Reports and news articles:** all listed under [Sources](#sources).

There's more on each file in [`data/README.md`](data/README.md).

**Worth knowing:**

- The app runs on **made-up demo data**. A real pilot needs real school and family data.
- **Chart 1** uses 2013 because that's the latest national survey of textbooks per pupil. A 2022 audit in Kwara found two primary pupils still sharing every core textbook, so it hasn't gone away.
- **Chart 3** uses each country's latest year with both figures (2011 to 2024), so the years differ. Nigeria's is 2021, the latest year with a figure for the poorest children finishing primary. Chart 2 is newer (2025), but it counts who attends school, not who finishes.
- **Chart 4** uses each country's latest year since 2005. Nigeria has no secondary figure in the hackathon file.
- Completion rates (UNESCO) and enrollment rates (hackathon file) measure different things, so we never compare one with the other.

## 11. Run it yourself

**The app** (needs Node.js 20 or newer):

```bash
cd app
npm install
npm run dev      # open the address it prints, usually http://localhost:5173
npm run check    # checks both rules: 7 of 10 found, pay N19,000; 40 books safe to hand out
```

It's deployed on **Vercel** with the root directory set to `app`, and Vercel picks up the Vite build on its own. There's no backend, no sign-in and no API key, so there are no secrets in this repo. The deployment steps are in [app/README.md](app/README.md).

**The analysis** (needs Python 3.10 or newer):

```bash
pip install -r requirements.txt
python scripts/make_charts.py                    # redraws the five charts in charts/
jupyter lab notebooks/bookbridge_analysis.ipynb  # the data exploration notebook
```

To pull fresh data, run the `fetch_*.py` scripts, then `build_panel.py` and `merge_sources.py`.

**What's where:**

```
app/              the BookBridge app (React + Vite, deployed on Vercel)
app/sample-data/  made-up demo data for the app
charts/           the five charts in this README
data/             hackathon files, UNESCO, World Bank and DHS data (see data/README.md)
docs/             pitch deck, project proposal and README images
notebooks/        data cleaning and exploration
powerbi/          Power BI file and the data behind it
scripts/          download, merge and chart scripts (plus the deck fonts)
```

## Sources

**Data:** the hackathon's four Our World in Data files; UNESCO Institute for Statistics and World Bank data (downloaded 28 November 2026, see [`data/README.md`](data/README.md)); and the Nigeria DHS 2025 through the [DHS Program API](https://api.dhsprogram.com/rest/dhs/data?countryIds=NG&indicatorIds=ED_NARP_B_BTH,ED_NARS_B_BTH&breakdown=all&surveyYearStart=2024&f=html).

**Reports and articles:**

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

## Team

- **Ugochukwu:** pitch, deck and project lead
- **Mabel:** data, charts and this repository
- **Sowande:** the app and the demo video

We built this over one weekend for the 10Alytics Global Hackathon 2026.
