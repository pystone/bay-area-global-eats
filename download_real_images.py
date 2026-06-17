import json
import time
from pathlib import Path
from urllib.error import HTTPError
from urllib.parse import urlencode
from urllib.request import Request, urlopen


FILES = {
    "myanmar": "Green tea and peanut nibbles (10808703485).jpg",
    "ethiopia-eritrea": "Injera with eight kinds of stew.jpg",
    "afghanistan": "Afghan Palo.jpg",
    "pakistan": "Chicken nihari.jpg",
    "peru": "Cebiche-don-lucho.jpg",
    "philippines": "Authentic Kapampangan Sisig.jpg",
    "guam-chamorro": "Kelaguen 1534 (14529937155).jpg",
    "laos": "LaoFood LarbNeua.JPG",
    "cambodia": "Katieu.jpg",
    "georgia": "Old Tbilisi, Georgian khachapuri, Georgia.jpg",
    "portugal": "Bacalhau a Bras.jpg",
    "morocco": "Tajin aux pruneaux.JPG",
    "iran-persia": "Khoresht-e fesenjan.jpg",
    "el-salvador": "Pupusas El Salvador Centro America.JPG",
    "turkey": "Adana kebab.jpg",
}

USER_AGENT = "BayAreaGlobalEats/1.0 (local personal research project; https://openai.com)"


def fetch(url: str) -> tuple[str, bytes]:
    request = Request(url, headers={"User-Agent": USER_AGENT})
    last_error = None
    for attempt in range(4):
        try:
            with urlopen(request, timeout=45) as response:
                content_type = response.headers.get("Content-Type", "")
                return content_type, response.read()
        except HTTPError as error:
            last_error = error
            if error.code != 429:
                raise
            time.sleep(10 + attempt * 10)
    raise last_error


def thumb_url(title: str) -> str:
    params = urlencode(
        {
            "action": "query",
            "format": "json",
            "prop": "imageinfo",
            "titles": f"File:{title}",
            "iiprop": "url",
            "iiurlwidth": "1000",
        }
    )
    content_type, data = fetch(f"https://commons.wikimedia.org/w/api.php?{params}")
    if "json" not in content_type:
        raise RuntimeError(f"{title} API returned {content_type or 'unknown content type'}")
    pages = json.loads(data)["query"]["pages"]
    page = next(iter(pages.values()))
    return page["imageinfo"][0].get("thumburl") or page["imageinfo"][0]["url"]


def main() -> None:
    out_dir = Path(__file__).parent / "assets" / "real"
    out_dir.mkdir(parents=True, exist_ok=True)

    for slug, title in FILES.items():
        target = out_dir / f"{slug}.jpg"
        if target.exists() and target.stat().st_size > 50_000:
            print(f"{slug}: exists")
            continue
        url = thumb_url(title)
        content_type, data = fetch(url)
        if not content_type.startswith("image/"):
            raise RuntimeError(f"{slug} returned {content_type or 'unknown content type'}")
        target.write_bytes(data)
        print(f"{slug}: {len(data):,} bytes")
        time.sleep(3)


if __name__ == "__main__":
    main()
