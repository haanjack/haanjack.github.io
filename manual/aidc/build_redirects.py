"""Create GitHub Pages redirects for the former AIDC Studio URLs."""

import argparse
from html import escape
import json
from pathlib import Path
from shutil import copytree
from urllib.parse import quote

parser = argparse.ArgumentParser(description=__doc__)
parser.add_argument("site_dir", type=Path)
site = parser.parse_args().site_dir

project = Path("aidc-studio")
legacy_project = Path("studio") / project
manual = project / "manual"
legacy_manual = legacy_project / "manual"


def redirect(old_file: Path, new_file: Path) -> None:
    """Point an old HTML entry at a page produced by the current build."""
    target = site / new_file
    if not target.is_file():
        raise FileNotFoundError(target)

    destination = "/" + quote(new_file.as_posix())
    if new_file.name == "index.html":
        destination = destination.removesuffix("index.html")

    destination_html = escape(destination, quote=True)
    output = site / old_file
    output.parent.mkdir(parents=True, exist_ok=True)
    output.write_text(
        f"""<!doctype html>
<html lang="ko">
<meta charset="utf-8">
<title>AIDC Studio 페이지 이동</title>
<link rel="canonical" href="{destination_html}">
<script>location.replace({json.dumps(destination)} + location.search + location.hash);</script>
<noscript><meta http-equiv="refresh" content="0; url={destination_html}"></noscript>
<a href="{destination_html}">새 주소로 이동</a>
</html>
""",
        encoding="utf-8",
    )


redirect(legacy_project / "index.html", project / "index.html")
redirect(manual / "discussion/index.html", manual / "reference/index.html")
for index in sorted((site / manual).rglob("index.html")):
    page = index.relative_to(site / manual)
    redirect(legacy_manual / page, manual / page)

# Preserve links to downloaded project JSON files and images under the old manual.
copytree(site / manual / "assets", site / legacy_manual / "assets", dirs_exist_ok=True)
