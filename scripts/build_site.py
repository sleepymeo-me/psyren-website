"""Assemble only public site files and version CSS/JS URLs for GitHub Pages."""
from datetime import datetime, timezone
import json
from pathlib import Path
import re
import shutil
import subprocess

ROOT = Path(__file__).resolve().parents[1]
OUTPUT = ROOT / "site-dist"
revision = subprocess.check_output(["git", "rev-parse", "HEAD"], cwd=ROOT, text=True).strip()
if not re.fullmatch(r"[0-9a-f]{40,64}", revision):
    raise ValueError("Expected a Git commit hash for this release")
version = revision[:12]
if OUTPUT.is_symlink():
    raise ValueError("Refusing to overwrite a symlink at site-dist")
if OUTPUT.exists():
    shutil.rmtree(OUTPUT)
OUTPUT.mkdir()

for source in ROOT.glob("*.html"):
    content = source.read_text()
    content = re.sub(
        r'((?:href|src)=")((?:site|theme|legal)\.(?:css|js))(?:\?v=[^"\s]*)?(")',
        lambda match: f'{match[1]}{match[2]}?v={version}{match[3]}',
        content,
    )
    content = content.replace("</head>", f'<meta name="psyren-build" content="{revision}" /></head>')
    (OUTPUT / source.name).write_text(content)
for filename in ["site.css", "site.js", "theme.css", "theme.js", "legal.css", ".nojekyll"]:
    shutil.copy2(ROOT / filename, OUTPUT / filename)
shutil.copytree(ROOT / "assets", OUTPUT / "assets")
(OUTPUT / "version.json").write_text(json.dumps({
    "release": "2.1",
    "commit": revision,
    "built_at": datetime.now(timezone.utc).isoformat(),
}, indent=2) + "\n")

assert not (OUTPUT / "tests").exists()
assert not (OUTPUT / "node_modules").exists()
assert f'theme.js?v={version}' in (OUTPUT / "index.html").read_text()
print(f"Built Psyren 2.1 ({version}) in site-dist/ with versioned CSS and JavaScript.")
