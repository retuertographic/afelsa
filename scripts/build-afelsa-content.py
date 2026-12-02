"""Builds the afelsa inner-page content JSON from extraction dumps.

Usage: python3 scripts/build-afelsa-content.py <extraction-data-dir>
Writes src/components/sites/afelsa/content/*.json and scripts/afelsa-images.txt
(one "source-url<TAB>local-path" per line, consumed by download-afelsa-images.py).
"""
import json, re, sys, html
from pathlib import Path

src = Path(sys.argv[1])
root = Path(__file__).resolve().parent.parent
out = root / "src/components/sites/afelsa/content"
out.mkdir(parents=True, exist_ok=True)
images = {}

def local(url):
    m = re.search(r"/wp-content/uploads/(.+)\.(jpe?g|png|webp)$", url, re.I)
    if not m:
        raise ValueError(url)
    path = "/sites/afelsa/up/" + m.group(1) + ".webp"
    images[url] = path
    return path

LOCAL_ROUTES = set()

def relink(h):
    def rep(m):
        url = m.group(1)
        mm = re.match(r"https?://(?:www\.)?afelsa\.es(/[^\"#?]*)?/?$", url)
        if mm:
            path = (mm.group(1) or "/").rstrip("/") or "/"
            if path == "/" or path.strip("/") in LOCAL_ROUTES or path.startswith("/producto/"):
                return 'href="%s"' % (path if path == "/" else path + "/")
        return m.group(0)
    h = re.sub(r'href="([^"]+)"', rep, h)
    # drop editor-only data attributes
    h = re.sub(r'\s+data-(start|end)="\d+"', "", h)
    return h.strip()

cats = json.load(open(src / "categories.json"))
products = {p["slug"]: p for p in json.load(open(src / "products.json"))}
pages = json.load(open(src / "products-pages.json"))
posts = json.load(open(src / "posts.json"))
legal_slugs = ["aviso-legal", "politica-de-cookies", "politica-privacidad"]
LOCAL_ROUTES.update(cats.keys())
LOCAL_ROUTES.update(legal_slugs)
LOCAL_ROUTES.update(p["slug"] for p in posts)
LOCAL_ROUTES.update(["sobre-afelsa", "contacto", "presupuesto"])

def slugify_filter(f):
    return f.lstrip(".")

order = ["ceramica-pavimentos-revestimientos", "platos-de-ducha", "griferia", "sanitarios",
         "muebles-de-bano", "mamparas-roca", "mamparas-duscholux", "cocinas-delta", "cocinas-roca"]
cat_out = []
for slug in order:
    c = cats[slug]
    filters = [{"label": f["label"], "key": "*" if f["filter"] == "*" else slugify_filter(f["filter"])} for f in c["filters"]]
    items = []
    for it, cls in zip(c["items"], c["domItems"]):
        link = it["link"]
        m = re.search(r"/producto/([^/]+)/?", link)
        items.append({
            "name": it["name"],
            "image": local(it["image"]),
            "keys": cls.split(),
            "href": "/producto/%s/" % m.group(1) if m else link,
        })
    cat_out.append({"slug": slug, "title": html.unescape(c["title"]), "heading": c["heading"], "filters": filters, "items": items, "text": relink(c["text"])})
json.dump(cat_out, open(out / "categories.json", "w"), ensure_ascii=False, indent=1)

def clean_short(h):
    """Keep only text-bearing headings/paragraphs; the source pastes empty markup from elsewhere."""
    parts = re.findall(r"<(h[1-6]|p)\b[^>]*>(.*?)</\1>", h, re.S)
    kept = ["<%s>%s</%s>" % (t, body.strip(), t) for t, body in parts if re.sub(r"<[^>]+>|&nbsp;|\s", "", body)]
    return "".join(kept) if kept else re.sub(r"<[^>]+>", "", h).strip()

prod_out = []
for slug, pg in pages.items():
    pr = products[slug]
    blocks = []
    for b in pg["blocks"]:
        if b["type"] == "text":
            blocks.append({"type": "text", "html": relink(b["html"])})
        elif b["type"] == "heading":
            blocks.append({"type": "heading", "text": b["text"]})
        elif b["type"] == "gallery":
            blocks.append({"type": "gallery", "images": [local(u) for u in b["images"]]})
    prod_out.append({
        "slug": slug,
        "title": html.unescape(pr["name"]),
        "short": clean_short(pr["short_description"]),
        "hero": local(pg["hero"]) if pg["hero"] else "",
        "blocks": blocks,
    })
prod_out.sort(key=lambda p: p["slug"])
json.dump(prod_out, open(out / "products.json", "w"), ensure_ascii=False, indent=1)

post_out = [{"slug": p["slug"], "title": html.unescape(p["title"]["rendered"]), "date": p["date"], "html": relink(p["content"]["rendered"])} for p in posts]
json.dump(post_out, open(out / "posts.json", "w"), ensure_ascii=False, indent=1)
legal_out = []
for s in legal_slugs:
    p = json.load(open(src / ("page-%s.json" % s)))[0]
    legal_out.append({"slug": s, "title": html.unescape(p["title"]["rendered"]), "html": relink(p["content"]["rendered"])})
json.dump(legal_out, open(out / "legal.json", "w"), ensure_ascii=False, indent=1)

extra = [
    "https://afelsa.es/wp-content/uploads/2025/07/logo-afelsa.png",
    "https://afelsa.es/wp-content/uploads/2025/07/bano-hall-4-1240x350-1.webp",
    "https://afelsa.es/wp-content/uploads/2025/08/EEYB3191BI38476_1098_BOHARS_OLIVO_20X120_SZ5-scaled.jpg",
    "https://afelsa.es/wp-content/uploads/2025/09/afelsa-tfee-150x150.webp",
    "https://afelsa.es/wp-content/uploads/2025/09/afelsa-GC-150x150.webp",
    "https://afelsa.es/wp-content/uploads/2025/09/Afelsa-La-Palma-150x150.jpg",
    "https://afelsa.es/wp-content/uploads/2025/09/EL-Bano-Barato-Los-Llanos-150x150.webp",
]
for u in extra:
    local(u)
with open(root / "scripts/afelsa-images.txt", "w") as f:
    for u, p in sorted(images.items()):
        f.write("%s\t%s\n" % (u, p))
print(len(cat_out), "categories,", len(prod_out), "products,", len(images), "images")
