"""Create a private project snapshot after npm run check."""
import re
import sys
from pathlib import Path
from zipfile import ZipFile, ZIP_DEFLATED

root = Path(__file__).resolve().parents[1]
if len(sys.argv) != 2 or not re.fullmatch(r"[A-Za-z0-9][A-Za-z0-9_.-]*", sys.argv[1]):
    raise SystemExit("Usage: python3 scripts/archive.py v16")
target = root.parent / f"Four-Seasons-at-Columbia-{sys.argv[1]}.zip"
items = ["AGENTS.md", "CHANGELOG.md", "README.md", ".gitignore", "rsbuild.config.ts",
         "package.json", "package-lock.json", "biome.json", "tsconfig.json", "dist/index.html",
         "src", "references", "scripts", "tests"]
paths = []
for item in items:
    source = root / item
    if not source.exists():
        raise SystemExit(f"Missing {item}. Check the build and reference assets.")
    for file in sorted(source.rglob("*")) if source.is_dir() else [source]:
        if file.is_file() and not file.is_symlink() and not (
            {"node_modules", ".git", "__pycache__", ".DS_Store", ".venv"} & set(file.parts)
        ) and file.suffix not in {".zip", ".log", ".pyc"}:
            paths.append(file)
with ZipFile(target, "x", compression=ZIP_DEFLATED, compresslevel=7) as out:
    for file in paths:
        out.write(file, Path("Four-Seasons-at-Columbia") / file.relative_to(root))
print(target)
