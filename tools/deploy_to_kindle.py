# -*- coding: utf-8 -*-
r"""
跨平台一键将 MeowStudy 部署到 USB 连接的 Kindle 设备（保护已有存档）。
用法：python tools/deploy_to_kindle.py [--target I:\]
"""
import argparse
import os
import pathlib
import shutil
import string
import sys

ROOT = pathlib.Path(__file__).resolve().parent.parent
APP_SRC = ROOT / "app" / "com.kids.meowstudy"


def detect_kindle_root():
    # Windows: 扫描盘符中同时存在 documents 和 .active_content_sandbox 或 apps 的可移动盘
    if sys.platform.startswith("win"):
        for letter in string.ascii_uppercase:
            root = pathlib.Path(f"{letter}:\\")
            if (root / "documents").is_dir() and ((root / "system").is_dir() or (root / "apps").is_dir()):
                return root
    else:
        # macOS / Linux 常见挂载点
        for base in (pathlib.Path("/Volumes/Kindle"), pathlib.Path("/media"), pathlib.Path("/run/media")):
            if base.name == "Kindle" and (base / "documents").is_dir():
                return base
            if base.is_dir():
                for cand in base.rglob("Kindle"):
                    if (cand / "documents").is_dir():
                        return cand
    return None


def main():
    parser = argparse.ArgumentParser(description="Deploy MeowStudy to USB-connected Kindle")
    parser.add_argument("--target", help="Optional Kindle mount root (e.g. I:\\ or /Volumes/Kindle)")
    args = parser.parse_args()

    kindle_root = pathlib.Path(args.target) if args.target else detect_kindle_root()
    if not kindle_root or not kindle_root.is_dir():
        raise SystemExit("[ERROR] 未检测到 Kindle 设备，请确认已通过 USB 连接或使用 --target 指定盘符。")

    dest = kindle_root / "apps" / "com.kids.meowstudy"
    if dest.exists():
        # 清理旧版本残余文件（不影响 Kindle localStorage 存档！）
        shutil.rmtree(dest)
    shutil.copytree(APP_SRC, dest)
    print(f"[OK] Deployed MeowStudy v3.0 to: {dest}")
    for p in sorted(dest.rglob("*")):
        if p.is_file():
            print("  -", p.relative_to(dest))


if __name__ == "__main__":
    main()
