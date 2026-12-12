"""Dependency-free validation for static pages, local links, anchors, and starter ZIP."""
from html.parser import HTMLParser
from pathlib import Path
from urllib.parse import unquote, urlsplit
import re
import zipfile

ROOT = Path(__file__).resolve().parents[1]
PAGES = list(ROOT.glob('*.html')) + list((ROOT / 'assets/examples').glob('*.html'))


class Document(HTMLParser):
    def __init__(self, source):
        super().__init__()
        self.ids = set()
        self.links = []
        self.h1_count = 0
        self.feed(source)

    def handle_starttag(self, tag, attrs):
        attributes = dict(attrs)
        if 'id' in attributes:
            assert attributes['id'] not in self.ids, f"Duplicate ID: {attributes['id']}"
            self.ids.add(attributes['id'])
        if tag == 'h1':
            self.h1_count += 1
        for attribute in ('href', 'src'):
            if attribute in attributes:
                self.links.append(attributes[attribute])


documents = {path: Document(path.read_text()) for path in PAGES}
checked = 0
for path, document in documents.items():
    source = path.read_text()
    assert 'data-theme-toggle' in source, f'{path.name}: missing theme switch'
    assert 'aria-label="Dark mode"' in source, f'{path.name}: missing accessible theme label'
    assert document.h1_count == 1, f'{path.name}: expected one h1'
    for link in document.links:
        parts = urlsplit(link)
        if parts.scheme or parts.netloc:
            continue
        target = (path.parent / unquote(parts.path)).resolve() if parts.path else path
        assert target.is_relative_to(ROOT), f'Link escapes the site: {link}'
        assert target.exists(), f'{path.name}: missing local target {link}'
        if parts.fragment and target in documents:
            assert parts.fragment in documents[target].ids, f'{path.name}: missing anchor {link}'
        checked += 1

for stylesheet in ['site.css', 'legal.css', 'theme.css']:
    for resource in re.findall(r"url\(['\"]?([^)'\"]+)", (ROOT / stylesheet).read_text()):
        assert (ROOT / resource).exists(), f'Missing CSS resource: {resource}'

starter = (ROOT / 'assets/examples/index.html').read_text()
for filename in ['theme.js', 'theme.css']:
    assert (ROOT / filename).read_text() in starter, f'Offline starter has stale {filename}'

with zipfile.ZipFile(ROOT / 'assets/examples/psyren-study-starter.zip') as archive:
    assert archive.testzip() is None, 'Invalid starter ZIP'
    assert archive.read('index.html') == (ROOT / 'assets/examples/index.html').read_bytes(), 'ZIP starter is out of date'

print(f'Passed: {len(PAGES)} pages, {checked} local references, CSS assets, and viewer-ready ZIP.')
