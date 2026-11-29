"""Build the five README charts in charts/.

Run from the repository root:
    python scripts/make_charts.py

Every number comes from a file in data/ (or, for chart 5, the app's demo data),
so re-running this after refreshing the data redraws the charts.
"""
from pathlib import Path
import json

import matplotlib
matplotlib.use("Agg")
import matplotlib.pyplot as plt
from matplotlib import font_manager
from matplotlib.patches import Rectangle
import pandas as pd

ROOT = Path(__file__).resolve().parent.parent
DATA = ROOT / "data"
OUT = ROOT / "charts"
OUT.mkdir(exist_ok=True)

# Same look as the pitch deck and the app
INK, BONE, ORANGE = "#121412", "#F3EFE6", "#FF5B2E"
GREY, LIGHT = "#5E5C55", "#D9D4C7"

for f in (ROOT / "scripts" / "fonts").glob("*.ttf"):
    font_manager.fontManager.addfont(str(f))
TITLE_FONT = "Anton"
plt.rcParams.update({
    "font.family": ["Archivo", "DejaVu Sans"],
    "font.size": 11,
    "text.color": INK,
    "axes.edgecolor": INK,
    "figure.facecolor": BONE,
    "axes.facecolor": BONE,
    "savefig.facecolor": BONE,
})

W, H, DPI = 10, 5.8, 200


def frame(title, subtitle, source):
    """A blank chart card with a headline, a plain-English subtitle and a source line."""
    fig = plt.figure(figsize=(W, H), dpi=DPI)
    fig.text(0.045, 0.93, title, fontfamily=TITLE_FONT, fontsize=25, color=INK, va="top")
    fig.text(0.045, 0.825, subtitle, fontsize=12.5, color=INK, va="top")
    fig.text(0.045, 0.04, source, fontsize=8.5, color=GREY, va="bottom")
    return fig


def bare(ax):
    for s in ax.spines.values():
        s.set_visible(False)
    ax.tick_params(length=0)


def ordinal(n):
    return {1: "1st", 2: "2nd", 3: "3rd"}.get(n, f"{n}th")


def save(fig, name):
    fig.savefig(OUT / name, dpi=DPI)
    plt.close(fig)
    print("saved", OUT / name)


# ---------------------------------------------------------------- 1. textbooks
def chart_textbooks():
    """World Bank Service Delivery Indicators, Nigeria public primary schools, 2013."""
    groups = [("English", 34), ("maths", 29)]
    fig = frame(
        "PICTURE A CLASS OF 100. ONLY 34 HAVE AN ENGLISH BOOK.",
        "In Nigeria's public primary schools, most children learn without a textbook of their own.",
        "Source: World Bank Service Delivery Indicators survey, Nigeria, 2013 (the latest national figure), "
        "cited in a World Bank policy note. The government's target is one textbook per pupil.",
    )
    for i, (subject, have) in enumerate(groups):
        ax = fig.add_axes([0.06 + i * 0.47, 0.13, 0.42, 0.6])
        ax.set_xlim(-0.6, 9.6)
        ax.set_ylim(-0.6, 9.6)
        ax.set_aspect("equal")
        ax.axis("off")
        for n in range(100):
            r, c = divmod(n, 10)
            colour = ORANGE if n < have else LIGHT
            ax.add_patch(Rectangle((c - 0.4, 9 - r - 0.4), 0.8, 0.8, color=colour, lw=0))
        fig.text(0.06 + i * 0.47 + 0.33, 0.60, f"{have}", fontfamily=TITLE_FONT, fontsize=54, color=ORANGE, va="center")
        fig.text(0.06 + i * 0.47 + 0.33, 0.47, f"pupils have\n{"an" if subject[0] in "AEIOU" else "a"} {subject}\nbook", fontsize=12, color=INK, va="center", linespacing=1.35)
    for ax in fig.axes:
        pos = ax.get_position()
        ax.set_position([pos.x0, pos.y0, pos.width * 0.7, pos.height])
    save(fig, "1_textbooks_per_pupil.png")


# ---------------------------------------------------------------- 2. wealth gap
def chart_wealth():
    df = pd.read_csv(DATA / "raw" / "dhs" / "nigeria_dhs2025_school_attendance.csv")
    sec = df[(df.indicator_id == "ED_NARS_B_BTH") & (df.group_type == "Wealth quintile")]
    order = ["Lowest", "Second", "Middle", "Fourth", "Highest"]
    labels = ["Poorest\nfifth", "Second", "Middle", "Fourth", "Richest\nfifth"]
    vals = [float(sec.loc[sec.group == g, "value_pct"].iloc[0]) for g in order]

    fig = frame(
        "RICH KIDS GO ON TO SECONDARY. POOR KIDS MOSTLY DON'T.",
        "Out of every 100 Nigerian teenagers, how many are in secondary school, from the poorest homes to the richest.",
        "Source: Nigeria Demographic and Health Survey 2025, via the DHS Program API (indicator ED_NARS_B_BTH).\n"
        "Net secondary attendance; households split into five equal groups by wealth.",
    )
    ax = fig.add_axes([0.08, 0.15, 0.86, 0.56])
    colours = [ORANGE] + [INK] * 4
    bars = ax.bar(range(5), vals, width=0.62, color=colours)
    for b, v, c in zip(bars, vals, colours):
        ax.text(b.get_x() + b.get_width() / 2, v + 2, f"{v:.0f}%", ha="center", va="bottom",
                fontfamily=TITLE_FONT, fontsize=22, color=c)
    ax.set_xticks(range(5), labels, fontsize=11.5)
    ax.get_xticklabels()[0].set_color(ORANGE)
    ax.get_xticklabels()[0].set_fontweight("bold")
    ax.set_yticks([])
    ax.set_ylim(0, 100)
    bare(ax)
    ax.axhline(0, color=INK, lw=1.2)
    ax.text(0, vals[0] + 15, "About 1 in 7", ha="center", va="bottom", fontsize=11, color=ORANGE, fontweight="bold")
    save(fig, "2_poorest_shut_out_nigeria.png")


# ---------------------------------------------------------------- 3. Africa gap
def chart_africa_gap():
    long = pd.read_csv(DATA / "processed" / "country_year_long.csv")
    regions = pd.read_csv(DATA / "processed" / "country_snapshot.csv")[["iso3", "country", "region"]]
    uis = long[long["source"] == "UNESCO UIS"]
    comp = (uis[uis["indicator"].isin(["primary_completion_pct", "primary_completion_poorest_pct"])]
            .pivot_table(index=["iso3", "year"], columns="indicator", values="value").reset_index())
    comp = comp.dropna(subset=["primary_completion_pct", "primary_completion_poorest_pct"])
    latest = comp.sort_values("year").groupby("iso3").tail(1).merge(regions, on="iso3")
    latest["gap"] = latest["primary_completion_pct"] - latest["primary_completion_poorest_pct"]
    ssa = latest[latest["region"] == "Sub-Saharan Africa"].sort_values("gap", ascending=False)
    top = ssa.head(10).iloc[::-1].reset_index(drop=True)
    n_countries = len(ssa)
    rank = int((ssa["iso3"].reset_index(drop=True) == "NGA").idxmax()) + 1
    wider = " and ".join(ssa["country"].iloc[: rank - 1])

    fig = frame(
        "FEW COUNTRIES LEAVE THEIR POOREST KIDS THIS FAR BEHIND",
        f"How many children finish primary school: everyone, against the poorest. "
        f"Only {wider} have a wider gap." if rank == 3 else
        f"How many children finish primary school: everyone, against the poorest. Nigeria is {ordinal(rank)} of {n_countries}.",
        "Source: UNESCO Institute for Statistics, completion rates by wealth. Latest year with both figures for each "
        "country, shown in brackets. The 10 widest gaps in Sub-Saharan Africa.",
    )
    ax = fig.add_axes([0.25, 0.12, 0.70, 0.62])
    for i, r in top.iterrows():
        is_ng = r["iso3"] == "NGA"
        line_c = ORANGE if is_ng else LIGHT
        ax.plot([r.primary_completion_poorest_pct, r.primary_completion_pct], [i, i], color=line_c, lw=3 if is_ng else 2.2, zorder=1)
        ax.scatter(r.primary_completion_poorest_pct, i, s=70, color=ORANGE, zorder=2)
        ax.scatter(r.primary_completion_pct, i, s=70, color=INK, zorder=2)
        w = "bold" if is_ng else "normal"
        ax.text(r.primary_completion_poorest_pct - 2, i, f"{r.primary_completion_poorest_pct:.0f}%", ha="right", va="center", fontsize=9.5, color=ORANGE, fontweight=w)
        ax.text(r.primary_completion_pct + 2, i, f"{r.primary_completion_pct:.0f}%", ha="left", va="center", fontsize=9.5, color=INK, fontweight=w)
    ax.set_yticks(range(len(top)), [f"{c} ({int(y)})" for c, y in zip(top.country, top.year)], fontsize=10.5)
    for lab, iso in zip(ax.get_yticklabels(), top.iso3):
        if iso == "NGA":
            lab.set_fontweight("bold")
            lab.set_color(ORANGE)
    ax.set_xlim(0, 108)
    ax.set_xticks([])
    bare(ax)
    ax.text(top.iloc[-1].primary_completion_poorest_pct, len(top) - 0.25, "Poorest 20%", color=ORANGE, fontsize=9.5, ha="center", va="bottom", fontweight="bold")
    ax.text(top.iloc[-1].primary_completion_pct, len(top) - 0.25, "All children", color=INK, fontsize=9.5, ha="center", va="bottom", fontweight="bold")
    ax.set_ylim(-0.6, len(top) + 0.3)
    save(fig, "3_poorest_gap_africa.png")


# ---------------------------------------------------------------- 4. hackathon file
def chart_drop():
    gap = pd.read_csv(DATA / "hackathon" / "gender_edu_gap.csv").rename(columns={
        "Entity": "country", "Code": "iso3", "Year": "year",
        "Combined total net enrolment rate, primary, female": "pg",
        "Combined total net enrolment rate, primary, male": "pb",
        "Combined total net enrolment rate, secondary, female": "sg",
        "Combined total net enrolment rate, secondary, male": "sb",
    })
    regions = pd.read_csv(DATA / "processed" / "country_snapshot.csv")[["iso3", "region"]]
    gap = gap[gap["iso3"].notna()].merge(regions, on="iso3", how="left")
    ok = gap[gap["year"] >= 2005].dropna(subset=["pg", "pb", "sg", "sb"])
    latest = ok.sort_values("year").groupby("iso3").tail(1).copy()
    latest["primary"] = (latest.pg + latest.pb) / 2
    latest["secondary"] = (latest.sg + latest.sb) / 2
    latest["drop"] = latest.primary - latest.secondary
    top = (latest[latest.region == "Sub-Saharan Africa"].sort_values("drop", ascending=False)
           .head(10).iloc[::-1].reset_index(drop=True))

    fig = frame(
        "THEY START SCHOOL. MOST NEVER REACH SECONDARY.",
        "Children in primary school against children in secondary, in the 10 African countries where the drop is steepest.",
        "Source: UNESCO via Our World in Data, hackathon file gender_edu_gap.csv. Net enrolment, girls and boys averaged;\n"
        "latest year since 2005, in brackets. Nigeria has no secondary figure in this file.",
    )
    ax = fig.add_axes([0.25, 0.12, 0.70, 0.62])
    for i, r in top.iterrows():
        ax.plot([r.secondary, r.primary], [i, i], color=LIGHT, lw=2.2, zorder=1)
        ax.scatter(r.secondary, i, s=70, color=ORANGE, zorder=2)
        ax.scatter(r.primary, i, s=70, color=INK, zorder=2)
        ax.text(r.secondary - 2, i, f"{r.secondary:.0f}%", ha="right", va="center", fontsize=9.5, color=ORANGE)
        ax.text(r.primary + 2, i, f"{r.primary:.0f}%", ha="left", va="center", fontsize=9.5, color=INK)
    ax.set_yticks(range(len(top)), [f"{c} ({int(y)})" for c, y in zip(top.country, top.year)], fontsize=10.5)
    ax.set_xlim(0, 112)
    ax.set_xticks([])
    bare(ax)
    ax.text(top.iloc[-1].secondary, len(top) - 0.25, "Secondary", color=ORANGE, fontsize=9.5, ha="center", va="bottom", fontweight="bold")
    ax.text(top.iloc[-1].primary, len(top) - 0.25, "Primary", color=INK, fontsize=9.5, ha="center", va="bottom", fontweight="bold")
    ax.set_ylim(-0.6, len(top) + 0.3)
    save(fig, "4_primary_to_secondary_drop.png")


# ---------------------------------------------------------------- 5. the demo
def chart_demo():
    demo = json.loads((ROOT / "app" / "sample-data" / "bookbridge_demo_data.json").read_text())
    total, found = demo_totals(demo)
    pay = total - found
    r = demo["expected_bookfinder_result"]
    fig = frame(
        "ONE PHOTO, TWO-THIRDS OFF THE BOOK BILL",
        f"Aisha snaps her son's book list. {r['found']} of the {r['total']} books are already nearby, "
        f"so she pays N{pay:,.0f}, not N{total:,.0f}.",
        "Made-up demo data from app/sample-data/bookbridge_demo_data.json. The N62,000 total matches a real book list "
        "reported by Daily Trust in 2025.",
    )
    ax = fig.add_axes([0.05, 0.36, 0.90, 0.24])
    ax.barh(0, found, color=ORANGE, height=0.8)
    ax.barh(0, pay, left=found, color=INK, height=0.8)
    ax.set_xlim(0, total)
    ax.axis("off")
    ax.text(found / 2, 0, f"N{found:,.0f}", ha="center", va="center", fontfamily=TITLE_FONT, fontsize=32, color=BONE)
    ax.text(found + pay / 2, 0, f"N{pay:,.0f}", ha="center", va="center", fontfamily=TITLE_FONT, fontsize=32, color=BONE)
    fig.text(0.05, 0.645, f"Full list: {r['total']} books, N{total:,.0f}", fontsize=13, fontweight="bold", color=INK)
    fig.text(0.05, 0.29, f"{r['found']} books already nearby", fontsize=12, color=ORANGE, fontweight="bold", va="top")
    fig.text(0.05, 0.235, "Aisha keeps this money", fontsize=11, color=GREY, va="top")
    x2 = 0.05 + 0.90 * found / total + 0.01
    fig.text(x2, 0.29, f"{r['total'] - r['found']} books bought new", fontsize=12, color=INK, fontweight="bold", va="top")
    fig.text(x2, 0.235, "What she still pays", fontsize=11, color=GREY, va="top")
    save(fig, "5_bookfinder_demo.png")


def demo_totals(demo):
    """Total list price and the value of the books BookFinder finds, from the app's demo data."""
    r = demo["expected_bookfinder_result"]
    return float(r["list_total"]), float(r["saved"])


if __name__ == "__main__":
    chart_textbooks()
    chart_wealth()
    chart_africa_gap()
    chart_drop()
    chart_demo()
