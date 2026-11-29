"""Download UNESCO Institute for Statistics (UIS) indicators for every country.

Source: https://api.uis.unesco.org/api/public/data/indicators
Output: data/raw/unesco/unesco_long.csv  (iso3, year, indicator, value)
"""
import csv
import json
import time
import urllib.request
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
OUT = ROOT / "data" / "raw" / "unesco" / "unesco_long.csv"

INDICATORS = {
    "CR.1": "primary_completion_pct",
    "CR.1.F": "primary_completion_female_pct",
    "CR.1.M": "primary_completion_male_pct",
    "CR.2": "lower_sec_completion_pct",
    "CR.2.F": "lower_sec_completion_female_pct",
    "CR.2.M": "lower_sec_completion_male_pct",
    "CR.3": "upper_sec_completion_pct",
    "CR.1.Q1": "primary_completion_poorest_pct",
    "CR.2.Q1": "lower_sec_completion_poorest_pct",
    "ROFST.1.CP": "primary_out_of_school_pct",
    "ROFST.2.CP": "lower_sec_out_of_school_pct",
    "ROFST.2.F.CP": "lower_sec_out_of_school_female_pct",
    "ROFST.2.M.CP": "lower_sec_out_of_school_male_pct",
    "ROFST.MOD.2": "lower_sec_out_of_school_modelled_pct",
    "XUNIT.GDPCAP.1.FSGOV.FFNTR": "gov_spend_per_primary_pupil_pct_gdppc",
    "XUNIT.GDPCAP.2.FSGOV.FFNTR": "gov_spend_per_lower_sec_pupil_pct_gdppc",
    "XUNIT.GDPCAP.2T3.FSGOV.FFNTR": "gov_spend_per_secondary_pupil_pct_gdppc",
    "XUNIT.PPPCONST.2T3.FSGOV.FFNTR": "gov_spend_per_secondary_pupil_ppp",
    "XUNIT.GDPCAP.1.FSHH.FFNTR": "household_spend_per_primary_pupil_pct_gdppc",
    "XUNIT.GDPCAP.2T3.FSHH.FFNTR": "household_spend_per_secondary_pupil_pct_gdppc",
    "XSPENDP.1.FDPUB.FNBOOKS": "books_share_of_primary_spend_pct",
    "XSPENDP.2T3.FDPUB.FNBOOKS": "books_share_of_secondary_spend_pct",
}

URL = "https://api.uis.unesco.org/api/public/data/indicators?indicator={code}&start=2000"


def fetch(code):
    for attempt in range(3):
        try:
            with urllib.request.urlopen(URL.format(code=code), timeout=120) as r:
                return json.load(r).get("records", [])
        except Exception as exc:  # network hiccup: wait and retry
            print(f"  retry {code}: {exc}")
            time.sleep(3 * (attempt + 1))
    return []


def main():
    OUT.parent.mkdir(parents=True, exist_ok=True)
    rows = 0
    with OUT.open("w", newline="") as f:
        w = csv.writer(f)
        w.writerow(["iso3", "year", "indicator", "value"])
        for code, name in INDICATORS.items():
            recs = fetch(code)
            for r in recs:
                if r.get("value") is None:
                    continue
                w.writerow([r["geoUnit"], r["year"], name, r["value"]])
                rows += 1
            print(f"{code:32s} {len(recs):6d} records")
    print(f"wrote {rows} rows -> {OUT}")


if __name__ == "__main__":
    main()
