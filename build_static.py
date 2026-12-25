from __future__ import annotations

import shutil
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

    # Copy index.html to docs/index.html (and 404.html fallback)
    src_index = STATIC_SRC / "index.html"
    shutil.copy2(src_index, DOCS_DIR / "index.html")
    shutil.copy2(src_index, DOCS_DIR / "404.html")

    # Copy static/ -> docs/static/ preserving relative paths used by index.html and modules
    shutil.copytree(STATIC_SRC, DOCS_DIR / "static", ignore=_ignore_patterns)

    # GitHub Pages: disable Jekyll processing so static/js/*.js and static/data/*.json serve cleanly
    (DOCS_DIR / ".nojekyll").write_text("", encoding="utf-8")

    file_count = sum(1 for p in DOCS_DIR.rglob("*") if p.is_file())
    has_synced = (DOCS_DIR / "static" / "data" / "synced_daily.json").exists()
    print(f"Built static bundle in {DOCS_DIR} ({file_count} files, synced_daily.json={has_synced})")
    return {"docsDir": str(DOCS_DIR), "fileCount": file_count, "hasSyncedDaily": has_synced}


if __name__ == "__main__":
    build_static()
