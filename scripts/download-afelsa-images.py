"""Downloads inner-page images listed in scripts/afelsa-images.txt and stores them
as WebP (max 1600px wide, quality 72) under public/. Skips files that exist."""
import io, sys, urllib.request
from concurrent.futures import ThreadPoolExecutor
from pathlib import Path
from PIL import Image

root = Path(__file__).resolve().parent.parent
pairs = [l.rstrip("\n").split("\t") for l in open(root / "scripts/afelsa-images.txt") if l.strip()]

def fetch(pair):
    url, path = pair
    dest = root / "public" / path.lstrip("/")
    if dest.exists():
        return 0
    dest.parent.mkdir(parents=True, exist_ok=True)
    for attempt in range(3):
        try:
            data = urllib.request.urlopen(urllib.request.Request(url, headers={"User-Agent": "Mozilla/5.0"}), timeout=60).read()
            break
        except Exception as e:
            err = e
    else:
        print("FAIL", url, err); return 0
    im = Image.open(io.BytesIO(data))
    im = im.convert("RGBA" if im.mode in ("RGBA", "LA", "P") else "RGB")
    if im.width > 1600:
        im = im.resize((1600, round(im.height * 1600 / im.width)), Image.LANCZOS)
    im.save(dest, "WEBP", quality=72, method=5)
    return 1

with ThreadPoolExecutor(8) as ex:
    n = sum(ex.map(fetch, pairs))
print("downloaded", n, "of", len(pairs))
