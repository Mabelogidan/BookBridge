"""Build a country-level panel (latest value per indicator) from the World Bank download."""
import json
from pathlib import Path

import pandas as pd

ROOT = Path(__file__).resolve().parent.parent
RAW = ROOT / "data" / "raw"
OUT = ROOT / "data" / "processed"
OUT.mkdir(parents=True, exist_ok=True)

long = pd.read_csv(RAW / "worldbank_education_long.csv")

# keep real countries only (drop regional aggregates)
meta = json.load(open(RAW / "countries_meta.json"))[1]
countries = pd.DataFrame(
    [
        {"iso3": m["id"], "region": m["region"]["value"], "income_group": m["incomeLevel"]["value"]}
        for m in meta
        if m["region"]["value"] != "Aggregates"
    ]
)
long = long[long.iso3.isin(countries.iso3)]

# wide panel: country x year
panel = long.pivot_table(index=["iso3", "country", "year"], columns="indicator", values="value").reset_index()
panel.to_csv(OUT / "country_year_panel.csv", index=False)

# latest available value per country and indicator, since 2010, with its year
recent = long[long.year >= 2010].sort_values("year")
latest = recent.groupby(["iso3", "indicator"]).tail(1)
values = latest.pivot(index="iso3", columns="indicator", values="value")
years = latest.pivot(index="iso3", columns="indicator", values="year").add_suffix("_year")
snap = countries.set_index("iso3").join(values, how="inner").join(years)
snap["country"] = long.drop_duplicates("iso3").set_index("iso3").country

# derived: spending per pupil in US dollars
snap["spend_per_primary_pupil_usd"] = snap.spend_per_primary_pupil_pct_gdppc / 100 * snap.gdp_per_capita_usd
snap["spend_per_secondary_pupil_usd"] = snap.spend_per_secondary_pupil_pct_gdppc / 100 * snap.gdp_per_capita_usd
# the drop-off between finishing primary and finishing lower secondary
snap["completion_drop_pts"] = snap.primary_completion_pct - snap.lower_sec_completion_pct
snap["completion_drop_female_pts"] = snap.primary_completion_female_pct - snap.lower_sec_completion_female_pct
snap["completion_drop_male_pts"] = snap.primary_completion_male_pct - snap.lower_sec_completion_male_pct

snap.reset_index().to_csv(OUT / "country_latest.csv", index=False)
print(f"panel rows {len(panel)}, countries in snapshot {len(snap)}")
