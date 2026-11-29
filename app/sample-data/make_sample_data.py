"""Builds BookBridge demo data. Everything here is MADE UP for the demo."""
import json, csv, math, random
random.seed(7)

# Demo area: Kaduna North (approximate city coordinates, made-up exact points)
schools = [
    {"id": "S1", "name": "Sunrise Primary School (demo)", "type": "public",  "lat": 10.5428, "lng": 7.4472},
    {"id": "S2", "name": "Riverside Primary School (demo)",  "type": "public",  "lat": 10.5531, "lng": 7.4605},
    {"id": "S3", "name": "Greenfield Community School (demo)",       "type": "public",  "lat": 10.5702, "lng": 7.4419},
    {"id": "S4", "name": "Bright Future Academy (demo)",       "type": "private", "lat": 10.5365, "lng": 7.4318},
    {"id": "S5", "name": "Hilltop Nursery & Primary (demo)",   "type": "private", "lat": 10.5610, "lng": 7.4280},
]

# Book list for Primary 5 at S1 (prices in naira, total = 62,000, matching the deck example)
book_list = [
    {"title": "Mathematics 5",              "subject": "Mathematics",  "price": 8500},
    {"title": "English Studies 5",          "subject": "English",      "price": 8000},
    {"title": "Basic Science 5",            "subject": "Basic Science","price": 7000},
    {"title": "Social Studies 5",           "subject": "Social Studies","price": 6000},
    {"title": "Civic Education 5",          "subject": "Civic",        "price": 4500},
    {"title": "Cultural and Creative Arts 5","subject": "CCA",         "price": 4500},
    {"title": "Computer Studies 5",         "subject": "Computer",     "price": 7000},
    {"title": "Yoruba 5",                   "subject": "Language",     "price": 6000},
    {"title": "Agricultural Science 5",     "subject": "Agric",        "price": 6000},
    {"title": "Home Economics 5",           "subject": "Home Econ",    "price": 4500},
]
assert sum(b["price"] for b in book_list) == 62000

families = [
    {"id": f"F{i}", "display_name": n, "school_id": s, "lat": lat, "lng": lng}
    for i, (n, s, lat, lng) in enumerate([
        ("Bello family", "S1", 10.5440, 7.4498), ("Okafor family", "S1", 10.5401, 7.4455),
        ("Adamu family", "S2", 10.5519, 7.4630), ("Yusuf family", "S2", 10.5560, 7.4581),
        ("Eze family",   "S3", 10.5688, 7.4440), ("Ibrahim family","S3", 10.5725, 7.4398),
        ("Danjuma family","S4",10.5372, 7.4341), ("Musa family",  "S5", 10.5598, 7.4302),
    ], start=1)
]

# Demo parent (Mrs Aisha Sani, son in Primary 5 at S1). Home location is never shown to others.
parent = {"id": "P1", "display_name": "Aisha Sani", "child": "Musa Sani", "class": "Primary 5",
          "school_id": "S1", "lat": 10.5435, "lng": 7.4480}

def km(a, b):
    R = 6371
    dlat, dlng = math.radians(b["lat"]-a["lat"]), math.radians(b["lng"]-a["lng"])
    h = math.sin(dlat/2)**2 + math.cos(math.radians(a["lat"]))*math.cos(math.radians(b["lat"]))*math.sin(dlng/2)**2
    return round(2*R*math.asin(math.sqrt(h)), 1)

# Copies available to pass on. 7 of the 10 titles exist nearby (Computer Studies, Yoruba,
# Agricultural Science are NOT available, so the parent buys those 3 new: 7,000+6,000+6,000 = 19,000).
copies = []
cid = 1
def add(title, holder_type, holder_id, condition, years_left):
    global cid
    copies.append({"copy_id": f"C{cid:03d}", "title": title, "class": "Primary 5",
                   "holder_type": holder_type, "holder_id": holder_id,
                   "condition": condition, "years_left": years_left, "status": "available"})
    cid += 1

add("Mathematics 5", "school", "S1", "good", 3)
add("Mathematics 5", "school", "S1", "fair", 2)
add("English Studies 5", "family", "F1", "good", 3)
add("Basic Science 5", "school", "S2", "good", 3)
add("Social Studies 5", "family", "F2", "fair", 2)
add("Civic Education 5", "family", "F3", "good", 3)
add("Cultural and Creative Arts 5", "school", "S3", "fair", 2)
add("Home Economics 5", "family", "F5", "good", 3)
add("Basic Science 5", "family", "F6", "poor", 1)
extras = [("Mathematics 6","school","S1","good",3), ("English Studies 6","family","F4","fair",2),
          ("Basic Science 6","school","S2","good",3), ("Social Studies 4","family","F7","good",3),
          ("Mathematics 4","school","S3","fair",2)]
for t, ht, hid, cond, yrs in extras:
    copies.append({"copy_id": f"C{cid:03d}", "title": t, "class": "Primary " + t.split()[-1],
                   "holder_type": ht, "holder_id": hid, "condition": cond, "years_left": yrs,
                   "status": "available"}); cid += 1

def holder_point(c):
    pool = schools if c["holder_type"] == "school" else families
    return next(x for x in pool if x["id"] == c["holder_id"])

# Expected BookFinder result for the demo parent (what the app should show)
result, to_pay = [], 0
for b in book_list:
    matches = [c for c in copies if c["title"] == b["title"] and c["condition"] != "poor"]
    if matches:
        best = sorted(matches, key=lambda c: (c["holder_type"] != "school" or c["holder_id"] != parent["school_id"],
                                              km(parent, holder_point(c))))[0]
        place = ("Your child's school" if best["holder_type"] == "school" and best["holder_id"] == parent["school_id"]
                 else "Nearby school" if best["holder_type"] == "school" else "Family nearby")
        result.append({"title": b["title"], "found": True, "where": place,
                       "distance_km": km(parent, holder_point(best)), "condition": best["condition"],
                       "pickup": "School office at " + next(s["name"] for s in schools if s["id"] == (best["holder_id"] if best["holder_type"]=="school" else next(f["school_id"] for f in families if f["id"]==best["holder_id"]))),
                       "price_saved": b["price"]})
    else:
        result.append({"title": b["title"], "found": False, "where": "Buy new", "price": b["price"]})
        to_pay += b["price"]

# School screen data for S1: maths books stock and next year's need
good, fair, poor = 120, 85, 20
forecast_next_year, reserve = 150, 0.10
keep = math.ceil(forecast_next_year * (1 + reserve))      # 165
safe = good + fair - keep                                 # 205 - 165 = 40
school_stock = {
    "school_id": "S1", "title": "Mathematics 5",
    "copies": {"good": good, "fair": fair, "poor": poor},
    "pupils_now": 140, "pupils_next_year_forecast": forecast_next_year,
    "reserve_share": reserve, "keep_for_next_year": keep,
    "safe_to_hand_out_today": safe,
    "rule": "usable copies (good + fair) minus next year's forecast class plus a 10% reserve",
}

data = {"note": "ALL DATA IS MADE UP FOR THE BOOKBRIDGE DEMO", "schools": schools, "families": families,
        "demo_parent": parent, "book_list": {"school_id": "S1", "class": "Primary 5", "books": book_list},
        "copies": copies, "expected_bookfinder_result": {"found": sum(r["found"] for r in result),
        "total": len(result), "list_total": 62000, "to_pay": to_pay, "saved": 62000 - to_pay, "items": result},
        "school_stock": school_stock}
json.dump(data, open("bookbridge_demo_data.json", "w"), indent=2)
with open("copies.csv", "w", newline="") as f:
    w = csv.DictWriter(f, fieldnames=copies[0].keys()); w.writeheader(); w.writerows(copies)
print("found", data["expected_bookfinder_result"]["found"], "of 10, pay", to_pay, "save", 62000-to_pay)
