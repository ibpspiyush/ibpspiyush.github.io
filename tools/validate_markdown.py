#!/usr/bin/env python3

from __future__ import annotations

import re
import sys
from pathlib import Path


REQUIRED_SECTIONS = [
    "DBMS Fundamentals",
    "Data Abstraction",
    "Three-Schema Architecture",
    "Data Independence",
    "ER Model",
    "Relational Model",
    "Keys",
    "Integrity Constraints",
    "Functional Dependencies",
    "Normalization",
    "Decomposition",
    "Rapid Revision Tables",
    "Closed-Book Active Recall",
    "Completion Gate",
]


def validate_markdown(file_path: Path) -> list[str]:
    errors: list[str] = []

    if not file_path.exists():
        return [f"File not found: {file_path}"]

    if file_path.suffix.lower() != ".md":
        errors.append("File extension must be .md")

    content = file_path.read_text(encoding="utf-8")

    if not content.strip():
        return ["Markdown file is empty."]

    lines = content.splitlines()

    # Validate top-level title.
    first_content_line = next(
        (line.strip() for line in lines if line.strip()),
        ""
    )

    if not first_content_line.startswith("# "):
        errors.append(
            "The first non-empty line must be an H1 title using '# '.")

    # Only one H1 should normally exist in this note.
    h1_headings = [
        line for line in lines
        if re.match(r"^#\s+\S", line)
    ]

    if len(h1_headings) != 1:
        errors.append(
            f"Expected exactly one H1 heading, found {len(h1_headings)}."
        )

    # Check required section names anywhere in Markdown headings.
    headings = [
        re.sub(r"^#{1,6}\s+", "", line).strip()
        for line in lines
        if re.match(r"^#{1,6}\s+\S", line)
    ]

    for required_section in REQUIRED_SECTIONS:
        if not any(
            required_section.lower() in heading.lower()
            for heading in headings
        ):
            errors.append(
                f"Missing required section heading: {required_section}"
            )

    # Every fenced block must have a closing fence.
    fence_count = sum(
        1 for line in lines
        if line.strip().startswith("```")
    )

    if fence_count % 2 != 0:
        errors.append("Unclosed Markdown code fence detected.")

    # Detect malformed headings such as '#Heading'.
    malformed_headings = [
        f"Line {number}: {line}"
        for number, line in enumerate(lines, start=1)
        if re.match(r"^#{1,6}[^#\s]", line)
    ]

    if malformed_headings:
        errors.append(
            "Heading marker must be followed by a space:\n"
            + "\n".join(malformed_headings)
        )

    # Detect tabs, which can create accidental code blocks.
    tab_lines = [
        number
        for number, line in enumerate(lines, start=1)
        if "\t" in line
    ]

    if tab_lines:
        errors.append(
            "Tab characters found on lines: "
            + ", ".join(map(str, tab_lines))
        )

    # Detect the instructional save-path section accidentally copied.
    if re.search(r"(?im)^\*\*save path:\*\*\s*$", content):
        errors.append(
            "Remove the assistant-only '**Save path:**' section from the note."
        )

    # Simple table separator verification.
    for index, line in enumerate(lines):
        if re.match(r"^\s*\|?(?:\s*:?-{3,}:?\s*\|)+\s*$", line):
            if index == 0 or "|" not in lines[index - 1]:
                errors.append(
                    f"Line {index + 1}: table separator has no header row."
                )

    # Ensure file ends with a newline.
    if content and not content.endswith("\n"):
        errors.append("File should end with a newline.")

    return errors


def main() -> int:
    if len(sys.argv) != 2:
        print(
            "Usage: python tools/validate_markdown.py "
            "notes/IT_01_DBMS_Foundations_Normalization.md"
        )
        return 2

    file_path = Path(sys.argv[1])
    errors = validate_markdown(file_path)

    if errors:
        print(f"FAIL: {file_path}")
        for index, error in enumerate(errors, start=1):
            print(f"\n{index}. {error}")
        return 1

    print(f"PASS: {file_path}")
    print("Markdown structure and required DBMS sections are valid.")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
