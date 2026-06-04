from __future__ import annotations

import argparse
import re
from pathlib import Path


SECRET_PATTERNS = {
    "potential-api-key": re.compile(
        r"(?i)(api[_-]?key|token|secret|password)\s*[:=]\s*['\"][^'\"]+['\"]"
    ),
    "github-token": re.compile(r"gh[pousr]_[A-Za-z0-9]{20,}"),
}

TEXT_EXTENSIONS = {
    ".py",
    ".js",
    ".ts",
    ".json",
    ".md",
    ".html",
    ".css",
    ".yml",
    ".yaml",
    ".env",
    ".txt",
}

SKIP_PARTS = {".git", ".venv", "node_modules", "__pycache__", "data"}


def iter_files(root: Path):
    for path in root.rglob("*"):
        if not path.is_file():
            continue

        if any(part in SKIP_PARTS for part in path.parts):
            continue

        if path.suffix.lower() in TEXT_EXTENSIONS:
            yield path


def scan_file(path: Path) -> list[str]:
    findings: list[str] = []

    try:
        content = path.read_text(encoding="utf-8")
    except UnicodeDecodeError:
        return findings

    for label, pattern in SECRET_PATTERNS.items():
        for match in pattern.finditer(content):
            line_number = content.count("\n", 0, match.start()) + 1
            findings.append(f"[{label}] {path}:{line_number}")

    if path.name == "app.py" and "debug=True" in content:
        findings.append(
            f"[flask-debug] {path}: debug=True is enabled; keep it only for local development"
        )

    if path.name == "requirements.txt" and "Flask==" not in content:
        findings.append(
            f"[dependency-check] {path}: requirements.txt does not pin Flask explicitly"
        )

    return findings


def main() -> int:
    parser = argparse.ArgumentParser(
        description="Lightweight security scan for Projeto-AI"
    )
    parser.add_argument(
        "root",
        nargs="?",
        default=".",
        help="Repository root to scan",
    )
    args = parser.parse_args()

    root = Path(args.root).resolve()
    findings: list[str] = []

    for file_path in iter_files(root):
        findings.extend(scan_file(file_path))

    if not findings:
        print("No high-signal issues found by the lightweight scanner.")
        return 0

    print("Security scan findings:")
    for finding in findings:
        print(f"- {finding}")

    return 1


if __name__ == "__main__":
    raise SystemExit(main())
