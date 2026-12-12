"""Rebuild the downloadable ZIP after editing the self-contained HTML starter."""
from pathlib import Path
import zipfile

ROOT = Path(__file__).resolve().parents[1]
EXAMPLES = ROOT / 'assets/examples'
README = '''PSYREN STUDY STARTER

Open index.html in a browser, or import this ZIP through:
Psyren > Tools > Web App Viewer > local ZIP option.

The page is self-contained and makes no network requests.
Quiz answers are not persisted. Keep your notes in separate files.
Review the lesson against your textbook before using it for exam study.
'''

with zipfile.ZipFile(EXAMPLES / 'psyren-study-starter.zip', 'w', zipfile.ZIP_DEFLATED) as archive:
    for filename, content in [('index.html', (EXAMPLES / 'index.html').read_bytes()), ('README.txt', README.encode())]:
        info = zipfile.ZipInfo(filename, date_time=(2026, 12, 12, 0, 0, 0))
        info.compress_type = zipfile.ZIP_DEFLATED
        info.external_attr = 0o100644 << 16
        archive.writestr(info, content)

print('Rebuilt assets/examples/psyren-study-starter.zip')
