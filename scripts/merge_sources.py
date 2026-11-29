"""Merge UNESCO (UIS) and World Bank data into one country snapshot.

Rule: UNESCO is the primary source for completion, out-of-school and spending
(it is the official SDG 4 custodian). Completion rates come from UNESCO ONLY,
because World Bank "completion" uses a different method (it can exceed 100%).
For out-of-school and spending, World Bank fills gaps. For every value
we keep the year and the source, so nothing is silently mixed.

Spending in US$ is computed with GDP per capita from the SAME year as the
spending percentage (fixes the earlier year mismatch).

Outputs:
  data/processed/country_snapshot.csv   one row per country
  data/processed/country_year_long.csv  every value, both sources
"""
from pathlib import Path

import pandas as pd

ROOT = Path(__file__).resolve().parents[1]
RAW = ROOT / "data" / "raw"
PROC = ROOT / "data" / "processed"

MIN_YEAR = 2010

wb = pd.read_csv(RAW / "worldbank_education_long.csv")
un = pd.read_csv(RAW / "unesco" / "unesco_long.csv")
import json

# Country metadata: keep real countries only (drop "Aggregates").
meta = pd.DataFrame(
    [
        {
            "iso3": c["id"],
            "country": c["name"],
            "region": c["region"]["value"].strip(),
            "income_group": c["incomeLevel"]["value"],
        }
        for c in json.load(open(RAW / "countries_meta.json"))[1]
        if c["region"]["value"].strip() != "Aggregates"
    ]
)
countries = set(meta.iso3)

wb = wb[wb.iso3.isin(countries)].dropna(subset=["value"])
un = un[un.iso3.isin(countries)].dropna(subset=["value"])
wb["source"] = "World Bank WDI"
un["source"] = "UNESCO UIS"

long = pd.concat(
    [wb[["iso3", "year", "indicator", "value", "source"]], un[["iso3", "year", "indicator", "value", "source"]]]
)
PROC.mkdir(parents=True, exist_ok=True)
long.sort_values(["iso3", "indicator", "year"]).to_csv(PROC / "country_year_long.csv", index=False)


def latest(df, indicator):
    """Latest value since MIN_YEAR for one indicator -> value, year, source."""
    d = df[(df.indicator == indicator) & (df.year >= MIN_YEAR)]
    d = d.sort_values("year").groupby("iso3").tail(1).set_index("iso3")
    return d[["value", "year", "source"]]


def best(indicator_un, indicator_wb=None):
    """UNESCO first; World Bank fills countries UNESCO lacks or has older data for."""
    a = latest(un, indicator_un)
    if indicator_wb is None:
        return a
    b = latest(wb, indicator_wb)
    combined = pd.concat([a, b[~b.index.isin(a.index)]])
    # If World Bank is strictly newer, prefer it.
    newer = b.index.intersection(a.index)
    newer = newer[b.loc[newer, "year"].values > a.loc[newer, "year"].values]
    combined.loc[newer] = b.loc[newer]
    return combined


snap = meta.set_index("iso3")

FIELDS = {
    # name in snapshot: (UNESCO indicator, World Bank indicator or None)
    "primary_completion_pct": ("primary_completion_pct", None),
    "lower_sec_completion_pct": ("lower_sec_completion_pct", None),
    "upper_sec_completion_pct": ("upper_sec_completion_pct", None),
    "primary_completion_female_pct": ("primary_completion_female_pct", None),
    "lower_sec_completion_female_pct": ("lower_sec_completion_female_pct", None),
    "primary_completion_male_pct": ("primary_completion_male_pct", None),
    "lower_sec_completion_male_pct": ("lower_sec_completion_male_pct", None),
    "primary_completion_poorest_pct": ("primary_completion_poorest_pct", None),
    "lower_sec_completion_poorest_pct": ("lower_sec_completion_poorest_pct", None),
    "lower_sec_out_of_school_pct": ("lower_sec_out_of_school_pct", "lower_sec_out_of_school_pct"),
    "lower_sec_out_of_school_modelled_pct": ("lower_sec_out_of_school_modelled_pct", None),
    "lower_sec_out_of_school_female_pct": ("lower_sec_out_of_school_female_pct", None),
    "books_share_of_primary_spend_pct": ("books_share_of_primary_spend_pct", None),
    "books_share_of_secondary_spend_pct": ("books_share_of_secondary_spend_pct", None),
    "household_spend_per_primary_pupil_pct_gdppc": ("household_spend_per_primary_pupil_pct_gdppc", None),
    "household_spend_per_secondary_pupil_pct_gdppc": ("household_spend_per_secondary_pupil_pct_gdppc", None),
}
for name, (u, w) in FIELDS.items():
    d = best(u, w)
    snap[name] = d["value"]
    snap[name + "_year"] = d["year"]
    snap[name + "_source"] = d["source"]

# World Bank-only context fields.
for name in [
    "gdp_per_capita_usd",
    "primary_pupils",
    "secondary_pupils",
    "secondary_age_population",
    "primary_age_population",
    "secondary_gross_enrol_pct",
    "secondary_net_enrol_pct",
    "education_spend_pct_gdp",
    "learning_poverty_pct",
]:
    if name in set(wb.indicator):
        d = latest(wb, name)
        snap[name] = d["value"]
        snap[name + "_year"] = d["year"]

# Spending per pupil in US$, with GDP per capita from the same year.
gdp = wb[wb.indicator == "gdp_per_capita_usd"].set_index(["iso3", "year"])["value"]


def spend_usd(un_ind, wb_ind):
    d = best(un_ind, wb_ind).reset_index()
    d["gdp_same_year"] = [gdp.get((i, y)) for i, y in zip(d.iso3, d.year)]
    d["usd"] = d.value / 100 * d.gdp_same_year
    return d.set_index("iso3")


for level, un_ind, wb_ind in [
    ("primary", "gov_spend_per_primary_pupil_pct_gdppc", "spend_per_primary_pupil_pct_gdppc"),
    ("secondary", "gov_spend_per_secondary_pupil_pct_gdppc", "spend_per_secondary_pupil_pct_gdppc"),
    ("lower_sec", "gov_spend_per_lower_sec_pupil_pct_gdppc", None),
]:
    d = spend_usd(un_ind, wb_ind)
    snap[f"gov_spend_per_{level}_pupil_pct_gdppc"] = d["value"]
    snap[f"gov_spend_per_{level}_pupil_usd"] = d["usd"]
    snap[f"gov_spend_per_{level}_pupil_year"] = d["year"]
    snap[f"gov_spend_per_{level}_pupil_source"] = d["source"]

# Derived: how many points are lost between primary and lower secondary.
snap["completion_drop_pts"] = snap.primary_completion_pct - snap.lower_sec_completion_pct
snap["completion_drop_female_pts"] = snap.primary_completion_female_pct - snap.lower_sec_completion_female_pct
snap["completion_drop_male_pts"] = snap.primary_completion_male_pct - snap.lower_sec_completion_male_pct
snap["completion_drop_poorest_pts"] = snap.primary_completion_poorest_pct - snap.lower_sec_completion_poorest_pct

snap = snap.reset_index()
snap.to_csv(PROC / "country_snapshot.csv", index=False)

print("countries:", len(snap))
for col in [
    "completion_drop_pts",
    "lower_sec_out_of_school_pct",
    "gov_spend_per_secondary_pupil_usd",
    "books_share_of_primary_spend_pct",
]:
    print(f"  {col:40s} {snap[col].notna().sum()} countries")
