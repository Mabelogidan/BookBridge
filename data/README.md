# BookBridge data

Most figures were downloaded on 28 November 2026 from two public sources, plus one Nigerian household survey. You can re-run the scripts in `scripts/` to refresh them.

## Sources

- **UNESCO Institute for Statistics (UIS)**, via the public API at `api.uis.unesco.org`. UIS is the official keeper of the SDG 4 education numbers. We take completion rates, out-of-school rates, government spending per pupil and the share of school spending that goes on books and teaching materials from here.
- **Nigeria Demographic and Health Survey (DHS) 2025**, via the DHS Program API at `api.dhsprogram.com`. We take school attendance by household wealth (indicators `ED_NARP_B_BTH` and `ED_NARS_B_BTH`) from here. Saved in `raw/dhs/`.
- **World Bank, World Development Indicators**, via `api.worldbank.org`. We take GDP per capita, pupil numbers, school-age population and gross enrolment from here. It also fills gaps in out-of-school and spending figures where UNESCO has nothing.

## Files

| File | What it is |
| --- | --- |
| `raw/worldbank_education_long.csv` | 20 World Bank indicators, every country, 2000–2025 |
| `raw/dhs/nigeria_dhs2025_school_attendance.csv` | Primary and secondary attendance in Nigeria, 2025, by wealth fifth and by town or village |
| `raw/unesco/unesco_long.csv` | 22 UNESCO indicators, every country, 2000 onwards |
| `processed/country_year_long.csv` | Both sources stacked, with a `source` column |
| `processed/country_snapshot.csv` | One row per country: the latest value since 2010 for each measure, with its year and source |
| `processed/bookbridge_key_figures.csv` | The columns the pitch uses, sorted by the primary-to-secondary drop |

## How the numbers were handled

- **Completion rates come from UNESCO only.** The World Bank's "completion" figure uses a different method that can go above 100%, so mixing the two would compare apples with oranges.
- **Spending in US dollars uses GDP per capita from the same year as the spending figure.** UNESCO reports spending per pupil as a percentage of GDP per capita, so we convert it with that year's GDP per capita.
- **Every value keeps its year.** Some countries' latest figure is old (Mozambique's spending is from 2013, for example). Check the `_year` column before quoting a number.
- **`completion_drop_pts`** is the primary completion rate minus the lower-secondary completion rate. It is a rough measure of how many children finish primary but do not finish lower secondary.

## Known oddities

- Guinea's book share of secondary spending (65%) is almost certainly a reporting error. Leave it out.
- Nigeria has no government spending per pupil and no book-spending share in either source.
