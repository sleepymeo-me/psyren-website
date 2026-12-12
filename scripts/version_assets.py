"""Fingerprint source asset URLs for the existing main/root GitHub Pages setup."""
import hashlib
import json
from pathlib import Path
import re
import sys

ROOT = Path(__file__).resolve().parents[1]
ASSETS = ["legal.css", "site.css", "site.js", "theme.css", "theme.js"]
digest = hashlib.sha256()
for name in ASSETS:
    digest.update(name.encode())
    digest.update((ROOT / name).read_bytes())
version = digest.hexdigest()[:12]
changes = {}
for page in ROOT.glob("*.html"):
    content = page.read_text()
    updated = re.sub(
        r'((?:href|src)=")((?:site|theme|legal)\.(?:css|js))(?:\?v=[^"\s]*)?(")',
        lambda match: f'{match[1]}{match[2]}?v={version}{match[3]}',
        content,
    )
    if 'name="psyren-release"' not in updated:
        updated = updated.replace("</head>", '<meta name="psyren-release" content="2.1" />\n</head>')
    if content != updated:
        changes[page] = updated
manifest = ROOT / "version.json"
metadata = json.dumps({"release": "2.1", "assets_version": version}, indent=2) + "\n"
if not manifest.exists() or manifest.read_text() != metadata:
    changes[manifest] = metadata
if "--check" in sys.argv:
    if changes:
        raise SystemExit("Asset versions are stale. Run: python3 scripts/version_assets.py")
    print(f"Public asset fingerprints are current: {version}")
else:
    for path, content in changes.items():
        path.write_text(content)
    print(f"Versioned source CSS/JavaScript URLs: {version}")
