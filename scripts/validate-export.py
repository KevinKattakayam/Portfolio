"""Validate actual local links, image references, canonical URLs and fragments."""
import argparse
from html.parser import HTMLParser
from pathlib import Path
from urllib.parse import unquote, urlsplit

parser = argparse.ArgumentParser()
parser.add_argument("--base-path", default="")
parser.add_argument("--directory", default="out", type=Path)
args = parser.parse_args()

directory = args.directory.resolve()
base_path = args.base_path.rstrip("/")
canonical_host = "kevinkattakayam.dev"


class Document(HTMLParser):
    def __init__(self, file):
        super().__init__(convert_charrefs=True)
        self.ids = set()
        self.links = set()
        self.canonical = []
        self.share_images = []
        self.feed(file.read_text(encoding="utf-8"))

    def handle_starttag(self, tag, attributes):
        attrs = dict(attributes)
        if attrs.get("id"):
            self.ids.add(attrs["id"])
        for key in ("href", "src"):
            if attrs.get(key):
                self.links.add(attrs[key])
        if tag == "link" and attrs.get("rel") == "canonical":
            self.canonical.append(attrs.get("href"))
        if tag == "meta" and attrs.get("property") == "og:image":
            self.share_images.append(attrs.get("content"))


files = {file: Document(file) for file in directory.rglob("*.html")}
if not files:
    raise SystemExit(f"No HTML files in {directory}")

failures = set()
checked = 0
for filename, document in files.items():
    route = filename.relative_to(directory).as_posix()
    if route != "404.html" and not route.startswith("_"):
        if len(document.canonical) != 1 or urlsplit(document.canonical[0]).hostname != canonical_host:
            failures.add(f"{route}: missing or invalid canonical URL")
    for image in document.share_images:
        if not image or urlsplit(image).hostname != canonical_host:
            failures.add(f"{route}: invalid sharing image")
        elif not (directory / unquote(urlsplit(image).path).lstrip("/")).is_file():
            failures.add(f"{route}: sharing image missing: {image}")
    for link in document.links:
        parsed = urlsplit(link)
        if parsed.scheme or parsed.netloc:
            continue
        path = unquote(parsed.path)
        if path.startswith("/"):
            if base_path and path != base_path and not path.startswith(base_path + "/"):
                failures.add(f"{route}: URL outside export base path: {link}")
                continue
            target = directory / path.removeprefix(base_path).lstrip("/")
        elif path:
            target = filename.parent / path
        else:
            target = filename
        target = target.resolve()
        if target.is_dir():
            target = target / "index.html"
        checked += 1
        if not target.is_file():
            failures.add(f"{route}: missing: {link}")
        elif parsed.fragment and target in files and unquote(parsed.fragment) not in files[target].ids:
            failures.add(f"{route}: missing fragment: {link}")

print(f"{len(files)} HTML documents, {checked} local references, {len(failures)} findings")
for failure in sorted(failures):
    print(failure)
raise SystemExit(bool(failures))
