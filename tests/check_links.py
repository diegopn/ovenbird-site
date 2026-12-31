"""Check links and fragment targets in the generated Jekyll site."""

from html.parser import HTMLParser
from pathlib import Path
from sys import argv, exit
from urllib.parse import unquote, urljoin, urlsplit


class Page(HTMLParser):
    def __init__(self, path):
        super().__init__()
        self.ids = set()
        self.duplicates = set()
        self.links = []
        self.languages = []
        self.feed(path.read_text(encoding="utf-8"))

    def handle_starttag(self, tag, attrs):
        attrs = dict(attrs)
        if "id" in attrs:
            if attrs["id"] in self.ids:
                self.duplicates.add(attrs["id"])
            self.ids.add(attrs["id"])
        if tag in ("a", "link", "img", "script"):
            for attribute in ("href", "src"):
                if attribute in attrs:
                    self.links.append(attrs[attribute])
        if tag == "a" and "language-option" in attrs.get("class", "").split():
            self.languages.append((attrs.get("lang"), attrs.get("href")))


root = Path(argv[1] if len(argv) > 1 else "_site").resolve()
base = "https://diegopn.github.io/ovenbird-site/"
base_path = urlsplit(base).path
pages = {path: Page(path) for path in root.rglob("*.html")}
errors = []

if not pages:
    exit("No generated HTML files found. Run jekyll build first.")

for path, page in pages.items():
    relative = path.relative_to(root).as_posix()
    page_url = urljoin(base, relative.removesuffix("index.html") if path.name == "index.html" else relative)
    for duplicate in sorted(page.duplicates):
        errors.append(f"{relative}: duplicate id #{duplicate}")
    for href in page.links:
        if not href:
            errors.append(f"{relative}: empty link")
            continue
        target = urlsplit(urljoin(page_url, href))
        if target.scheme not in ("http", "https") or target.netloc != "diegopn.github.io":
            continue
        if not target.path.startswith(base_path):
            if not urlsplit(href).netloc:
                errors.append(f"{relative}: link outside site: {href}")
            continue
        destination = root / unquote(target.path[len(base_path):])
        if destination.is_dir():
            destination /= "index.html"
        if not destination.is_file():
            errors.append(f"{relative}: missing file: {href}")
        elif target.fragment and destination in pages:
            if unquote(target.fragment) not in pages[destination].ids:
                errors.append(f"{relative}: missing anchor: {href}")

    if relative == "privacy/index.html":
        if {language for language, _ in page.languages} != {"pt-BR", "en", "es"}:
            errors.append(f"{relative}: missing privacy language links")
        for language, href in page.languages:
            fragment = {"pt-BR": "pt", "en": "en", "es": "es"}.get(language)
            if not fragment or urljoin(page_url, href or "") != base + "privacy/#" + fragment:
                errors.append(f"{relative}: wrong privacy language link: {language} {href}")

if errors:
    exit("\n".join(errors))
print(f"Links and anchors checked in {len(pages)} generated pages.")
