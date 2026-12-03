"""Rebuild data.js (published products) and sw.js (new cache name) from the site catalog.
Usage: python make_pwa.py <website/database/seed/catalog.json>"""
import json, os, sys
H = os.path.dirname(os.path.abspath(__file__))
cat = json.load(open(sys.argv[1], encoding="utf-8"))
cats = {c["id"]: c for c in cat["categories"]}
subs = {s["id"]: s for s in cat["subcategories"]}
rows = []
for p in cat["products"]:
    s = subs[p["subcategory_id"]]; c = cats[s["category_id"]]
    rows.append([p["slug"], p["title"], p["kind"], "/%s/%s/%s/" % (c["slug"], s["slug"], p["slug"]), p["summary"], c["slug"], int(p["id"][1:])])
rows.sort(key=lambda r: r[1].lower())
out = {"version": cat["catalog_version"], "site": "https://playntools.com", "categories": [[c["slug"], c["name"]] for c in sorted(cat["categories"], key=lambda c: c.get("sort", 0))], "products": rows}
open(os.path.join(H, "data.js"), "w", encoding="utf-8", newline="\n").write("window.PNT_DATA = " + json.dumps(out, ensure_ascii=False, separators=(",", ":")) + ";\n")
sw = open(os.path.join(H, "sw.js.template"), encoding="utf-8").read().replace("@VER@", "v%d" % cat["catalog_version"])
open(os.path.join(H, "sw.js"), "w", encoding="utf-8", newline="\n").write(sw)
print(len(rows), "products, catalog version", cat["catalog_version"])
