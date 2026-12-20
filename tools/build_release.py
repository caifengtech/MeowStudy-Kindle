# -*- coding: utf-8 -*-
"""
一键构建 MeowStudy-Kindle GitHub Release 压缩包。
输出：dist/MeowStudy-Kindle-<version>.zip
"""
import json
import pathlib
import zipfile

ROOT = pathlib.Path(__file__).resolve().parent.parent
APP_DIR = ROOT / "app" / "com.kids.meowstudy"
DIST_DIR = ROOT / "dist"


def main():
    manifest = json.loads((APP_DIR / "manifest.json").read_text(encoding="utf-8"))
    version = manifest.get("appVersion", "v3.0.0")
    DIST_DIR.mkdir(parents=True, exist_ok=True)
    zip_path = DIST_DIR / f"MeowStudy-Kindle-{version}.zip"

    with zipfile.ZipFile(zip_path, "w", compression=zipfile.ZIP_DEFLATED) as zf:
        for file_path in sorted(APP_DIR.rglob("*")):
            if file_path.is_file():
                rel = file_path.relative_to(ROOT / "app")
                zf.write(file_path, arcname=str(pathlib.Path("apps") / rel))
        for doc_name in ("README.md", "README_ZH.md", "LICENSE"):
            doc_path = ROOT / doc_name
            if doc_path.exists():
                zf.write(doc_path, arcname=doc_name)

    print(f"[OK] Built release package: {zip_path} ({zip_path.stat().st_size} bytes)")


if __name__ == "__main__":
    main()
