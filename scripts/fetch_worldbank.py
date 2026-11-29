"""Download World Bank (UNESCO-sourced) education indicators for all countries, 2000-2025."""
import json
import sys
import time
import urllib.request
from pathlib import Path

import pandas as pd

OUT = Path(__file__).resolve().parent.parent / "data" / "raw"
OUT.mkdir(parents=True, exist_ok=True)

INDICATORS = {
    "SE.PRM.NENR": "primary_net_enrol_pct",
    "SE.SEC.NENR": "secondary_net_enrol_pct",
    "SE.PRM.ENRR": "primary_gross_enrol_pct",
    "SE.SEC.ENRR": "secondary_gross_enrol_pct",
    "SE.PRM.CMPT.ZS": "primary_completion_pct",
    "SE.PRM.CMPT.FE.ZS": "primary_completion_female_pct",
    "SE.PRM.CMPT.MA.ZS": "primary_completion_male_pct",
    "SE.SEC.CMPT.LO.ZS": "lower_sec_completion_pct",
    "SE.SEC.CMPT.LO.FE.ZS": "lower_sec_completion_female_pct",
    "SE.SEC.CMPT.LO.MA.ZS": "lower_sec_completion_male_pct",
    "SE.SEC.UNER.LO.ZS": "lower_sec_out_of_school_pct",
    "SE.PRM.ENRL": "primary_pupils",
    "SE.SEC.ENRL": "secondary_pupils",
    "SP.PRM.TOTL.IN": "primary_age_population",
    "SP.SEC.TOTL.IN": "secondary_age_population",
    "SE.XPD.PRIM.PC.ZS": "spend_per_primary_pupil_pct_gdppc",
    "SE.XPD.SECO.PC.ZS": "spend_per_secondary_pupil_pct_gdppc",
    "SE.XPD.TOTL.GD.ZS": "education_spend_pct_gdp",
    "NY.GDP.PCAP.CD": "gdp_per_capita_usd",
    "SE.LPV.PRIM": "learning_poverty_pct",
}


def fetch(code: str) -> list[dict]:
    rows, page, pages = [], 1, 1
    while page <= pages:
        url = (
            f"https://api.worldbank.org/v2/country/all/indicator/{code}"
            f"?format=json&date=2000:2025&per_page=20000&page={page}"
        )
        for attempt in range(3):
            try:
                with urllib.request.urlopen(url, timeout=60) as r:
                    meta, data = json.load(r)
                break
            except Exception as exc:  # retry transient failures
                if attempt == 2:
                    raise
                time.sleep(2)
        pages = meta.get("pages", 1)
        rows.extend(data or [])
        page += 1
    return rows


def main() -> None:
    records = []
    for code, name in INDICATORS.items():
        data = fetch(code)
        for d in data:
            if d["value"] is None:
                continue
            records.append(
                {
                    "iso3": d["countryiso3code"],
                    "country": d["country"]["value"],
                    "year": int(d["date"]),
                    "indicator": name,
                    "value": d["value"],
                }
            )
        print(f"{code:22s} {name:38s} {sum(1 for d in data if d['value'] is not None):6d} values", file=sys.stderr)
    df = pd.DataFrame(records)
    df.to_csv(OUT / "worldbank_education_long.csv", index=False)
    print(f"saved {len(df)} rows", file=sys.stderr)


if __name__ == "__main__":
    main()
