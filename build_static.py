from __future__ import annotations

import re
import shutil
import time
from pathlib import Path

ROOT = Path(__file__).resolve().parent
STATIC_SRC = ROOT / "static"
DOCS_DIR = ROOT / "docs"


def _ignore_patterns(_dir: str, names: list[str]) -> set[str]:
    ignored: set[str] = set()
    for name in names:
        if name == "__pycache__" or name.endswith((".tmp", ".pyc", ".pyo")):
            ignored.add(name)
    return ignored


def build_static() -> dict[str, int | str]:
    """Export standalone zero-server static bundle into docs/ for GitHub/Cloudflare Pages."""
    # Ensure static/data/synced_daily.json is freshly synced from sync_ledger/user_progress
    try:
        import auto_updater  # noqa: PLC0415

        ledger = auto_updater.load_ledger()
        auto_updater.save_ledger(ledger)
    except Exception as exc:
        print(f"Warning: could not refresh synced_daily.json via auto_updater: {exc}")

    if DOCS_DIR.exists():
        shutil.rmtree(DOCS_DIR)
    DOCS_DIR.mkdir(parents=True, exist_ok=True)

    # Copy index.html to docs/index.html (and 404.html fallback) with build-time cache busting
    build_tag = str(int(time.time()))
    src_index = (STATIC_SRC / "index.html").read_text(encoding="utf-8")
    busted_index = (
        src_index.replace('./static/styles.css"', f'./static/styles.css?v={build_tag}"')
        .replace('./static/js/app.js"', f'./static/js/app.js?v={build_tag}"')
    )
    (DOCS_DIR / "index.html").write_text(busted_index, encoding="utf-8")
    (DOCS_DIR / "404.html").write_text(busted_index, encoding="utf-8")

    # Copy static/ -> docs/static/ preserving relative paths used by index.html and modules
    shutil.copytree(STATIC_SRC, DOCS_DIR / "static", ignore=_ignore_patterns)

    # Cache-bust ES relative module imports inside docs/static/**/*.js so CDN never mixes stale chunks
    imp_re = re.compile(r'^(import\s+[\s\S]*?\s+from\s+["\'])(\.\.?\/[^"\']+\.js)(["\'];?)', re.MULTILINE)
    for js_file in (DOCS_DIR / "static").rglob("*.js"):
        txt = js_file.read_text(encoding="utf-8")
        new_txt = imp_re.sub(rf'\1\2?v={build_tag}\3', txt)
        if new_txt != txt:
            js_file.write_text(new_txt, encoding="utf-8")

    # GitHub Pages: disable Jekyll processing so static/js/*.js and static/data/*.json serve cleanly
    (DOCS_DIR / ".nojekyll").write_text("", encoding="utf-8")

    file_count = sum(1 for p in DOCS_DIR.rglob("*") if p.is_file())
    has_synced = (DOCS_DIR / "static" / "data" / "synced_daily.json").exists()
    print(f"Built static bundle in {DOCS_DIR} ({file_count} files, synced_daily.json={has_synced})")
    return {"docsDir": str(DOCS_DIR), "fileCount": file_count, "hasSyncedDaily": has_synced}


if __name__ == "__main__":
    build_static()
