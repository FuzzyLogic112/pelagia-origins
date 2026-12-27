"""Check the links used by the published guide and its offline bundle."""
import json
import re
from pathlib import Path

root = Path("emergence")
guide = (root / "README.md").read_text(encoding="utf8")
targets = ["docs/PLAY.md", "docs/BUILD.md", "docs/APP.md", "docs/DESIGN.md",
           "docs/TESTS.md", "CONTRIBUTING.md"]
for target in targets:
    href = f"https://github.com/FuzzyLogic112/pelagia-emergence/blob/main/{target}"
    assert f"]({href})" in guide, f"Missing guide link to {target}"

worker = (root / "app-sw.js").read_text(encoding="utf8")
assets = json.loads(re.search(r"new Set\((\[.*?\])\.map", worker)[1])
assert {"index.html", "index.pck", "index.wasm", "ocean.wasm"} <= set(assets)
for name in assets:
    assert (root / name).stat().st_size > 0, name

page = (root / "index.html").read_text(encoding="utf8")
config = json.loads(re.search(r"const GODOT_CONFIG = (\{.*?\});", page)[1])
for name, size in config["fileSizes"].items():
    assert (root / name).stat().st_size == size, name
