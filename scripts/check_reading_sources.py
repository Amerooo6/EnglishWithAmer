#!/usr/bin/env python3
"""Verify reading excerpts against the exact source Student Book PDFs.

Usage:
    python3 scripts/check_reading_sources.py --source-dir /path/to/books

Requires PyMuPDF (the ``fitz`` module). Original PDFs are deliberately not
distributed with the review files. Missing files, different file hashes, and
unmatched excerpts are failures, never successful skips.

This checks source fidelity, references, bank structure, and help links. It
does not replace the human review of question meaning or answer quality.
"""

from __future__ import annotations

import argparse
import hashlib
import json
import re
import sys
from contextlib import ExitStack
from pathlib import Path


class VerificationError(Exception):
    """A source or repository validation failed."""


def require(condition, message):
    if not condition:
        raise VerificationError(message)


def read_json(path):
    try:
        return json.loads(path.read_text(encoding="utf-8"))
    except (OSError, json.JSONDecodeError) as exc:
        raise VerificationError(f"Cannot read {path}: {exc}") from exc


def normalize(text):
    return re.sub(r"\s+", " ", text).strip()


def nonempty_text(value):
    return isinstance(value, str) and bool(value.strip())


def sha256_file(path):
    digest = hashlib.sha256()
    with path.open("rb") as stream:
        for chunk in iter(lambda: stream.read(1024 * 1024), b""):
            digest.update(chunk)
    return digest.hexdigest()


def verify_fragments(text, source, label):
    """Match literal fragments in order, allowing only marked omissions."""
    require(nonempty_text(text), f"{label}: missing excerpt text")
    fragments = [normalize(part) for part in text.split("[…]") if part.strip()]
    require(fragments, f"{label}: excerpt contains no words")
    offset = 0
    for number, fragment in enumerate(fragments, start=1):
        start = source.find(fragment, offset)
        require(start >= 0, f"{label}: fragment {number} does not match the PDF: {fragment[:100]!r}")
        offset = start + len(fragment)
    return len(fragments)


def verify_attributed_sections(text, source, labels, label):
    """Emma/Jim are attribution headings, not additions to quoted prose.

    Separate labelled excerpts may be presented in a different order from the
    book. Each section's quoted fragments must still match its source page in
    order. The source map records the manually verified speaker attribution.
    """
    sections = []
    for line in text.splitlines():
        stripped = line.strip()
        if stripped in labels:
            sections.append([stripped, []])
        elif sections:
            sections[-1][1].append(line)
        else:
            require(not stripped, f"{label}: unexpected text before an attribution heading")
    require([name for name, _ in sections] == labels, f"{label}: missing, repeated, or reordered attribution headings")
    count = 0
    for name, lines in sections:
        require(re.search(r"\b" + re.escape(name) + r"\b", source), f"{label}: attribution {name!r} not found on the source page")
        count += verify_fragments("\n".join(lines), source, f"{label}/{name}")
    return count


def source_label(book, printed_page):
    return f"Top Goal {book['level']} · Student's Book · p. {printed_page}"


def run(args):
    try:
        import fitz
    except ImportError as exc:
        raise VerificationError("PyMuPDF is required. Install the PyMuPDF package to provide the fitz module.") from exc

    repo = args.repo_dir.resolve()
    source_dir = args.source_dir.resolve()
    mapping = read_json(repo / "docs/reading-source-map.json")
    require(mapping.get("schema_version") == 1, "Unsupported reading source map schema")
    require(source_dir.is_dir(), f"Source directory is missing: {source_dir}")
    books = mapping["books"]
    require(len(books) == 3, "Source map must identify the three Student Books")

    # Fail before checking excerpts if any source is absent or is another edition.
    for code, book in books.items():
        filename = book["filename"]
        require(Path(filename).name == filename, f"{code}: source filename must not contain a path")
        path = source_dir / filename
        require(path.is_file(), f"{code}: required original PDF is missing: {filename}")
        actual = sha256_file(path)
        require(actual == book["sha256"], f"{code}: SHA-256 mismatch for {filename}; expected {book['sha256']}, got {actual}")

    bank_dir = repo / "static/practice"
    help_data = read_json(repo / "static/azzam/ticket-help.json")
    require(isinstance(help_data.get("skills"), dict), "ticket-help.json: missing skills")
    require(isinstance(help_data.get("cards"), dict), "ticket-help.json: missing cards")
    by_grade = {}
    all_help_ids = set()
    question_count = 0
    actual_reading_keys = set()
    for grade, expected in mapping["expected_bank_counts"].items():
        questions = read_json(bank_dir / f"grade-{grade}.json")
        require(isinstance(questions, list) and len(questions) == expected, f"Grade {grade}: expected {expected} bank questions")
        cards = help_data["cards"].get(grade)
        require(isinstance(cards, dict), f"Grade {grade}: missing ticket-help cards")
        indexed = {}
        for position, question in enumerate(questions, start=1):
            label = f"Grade {grade} question {position}"
            require(isinstance(question, dict), f"{label}: expected an object")
            require(nonempty_text(question.get("prompt")), f"{label}: missing prompt")
            choices = question.get("choices")
            require(isinstance(choices, list) and len(choices) == 2 and all(nonempty_text(c) for c in choices), f"{label}: exactly two nonempty choices are required")
            require(normalize(choices[0]).casefold() != normalize(choices[1]).casefold(), f"{label}: choices must be distinct")
            require(type(question.get("answer")) is int and question["answer"] in (0, 1), f"{label}: answer must be integer 0 or 1")
            help_id = question.get("help")
            require(nonempty_text(help_id), f"{label}: missing help ID")
            require(help_id not in all_help_ids, f"{label}: duplicate help ID {help_id}")
            all_help_ids.add(help_id)
            card = cards.get(help_id)
            require(isinstance(card, list) and len(card) == 3, f"{label}: broken ticket-help link {help_id}")
            require(card[0] in help_data["skills"], f"{label}: unknown help skill {card[0]!r}")
            require(isinstance(card[1], list) and all(type(p) is int and p > 0 for p in card[1]), f"{label}: invalid help page list")
            require(isinstance(card[2], str), f"{label}: invalid help source label")
            indexed[help_id] = question
            if "reading" in question:
                actual_reading_keys.add((grade, help_id))
            question_count += 1
        by_grade[grade] = indexed

    bank_sources = mapping["bank_readings"]
    mapped_reading_keys = {(str(item["grade"]), item["help"]) for item in bank_sources}
    require(len(bank_sources) == 13 and len(mapped_reading_keys) == 13, "Source map must contain exactly 13 distinct bank reading items")
    require(actual_reading_keys == mapped_reading_keys, f"Reading coverage mismatch; unmapped={sorted(actual_reading_keys - mapped_reading_keys)}, missing={sorted(mapped_reading_keys - actual_reading_keys)}")
    practice = read_json(repo / "static/azzam/page-practice.json")
    page_sources = mapping["page_practice_readings"]
    require(len(page_sources) == 3, "Source map must contain three page-practice reading blocks")

    with ExitStack() as stack:
        documents = {code: stack.enter_context(fitz.open(source_dir / book["filename"])) for code, book in books.items()}
        cached_pages = {}

        def get_source(item):
            code = item["book"]
            require(code in books, f"Unknown source book {code}")
            pdf_page = item["pdf_page"]
            require(type(pdf_page) is int and 1 <= pdf_page <= len(documents[code]), f"{code}: invalid PDF page {pdf_page}")
            key = (code, pdf_page)
            if key not in cached_pages:
                cached_pages[key] = normalize(documents[code][pdf_page - 1].get_text())
            source = cached_pages[key]
            # Only a documented PDF extraction artifact may be normalized
            # beyond whitespace. No prose is rewritten by these replacements.
            for replacement in item.get("source_layout_replacements", []):
                require(nonempty_text(replacement.get("reason")), f"{code}: unexplained layout normalization")
                before, after = replacement["from"], replacement["to"]
                require(before in source, f"{code} PDF p. {pdf_page}: documented extraction artifact was not found")
                source = source.replace(before, after, 1)
            return source

        for code, book in books.items():
            require(len(documents[code]) == book["page_count"], f"{code}: unexpected PDF page count")
            copyright_text = normalize(documents[code][book["copyright_pdf_page"] - 1].get_text())
            require(book["isbn13"] in copyright_text, f"{code}: ISBN not found on the copyright page")
            require(f"Copyright © {book['copyright_year']}" in copyright_text, f"{code}: copyright year does not match the Student Book")

        fragment_count = 0
        for item in bank_sources:
            grade, help_id = str(item["grade"]), item["help"]
            question = by_grade[grade][help_id]
            reading = question.get("reading")
            label = f"Grade {grade}/{help_id}"
            require(isinstance(reading, dict) and nonempty_text(reading.get("title")), f"{label}: missing reading title")
            expected_source = source_label(books[item["book"]], item["printed_page"])
            require(reading.get("source") == expected_source and question.get("source") == expected_source, f"{label}: displayed source does not match the source map")
            card = help_data["cards"][grade][help_id]
            require(card[1] == [item["printed_page"]] and card[2] == expected_source, f"{label}: help page/source differs from the reading reference")
            fragment_count += verify_fragments(reading.get("text"), get_source(item), label)

        page_item_count = 0
        checked_page_keys = set()
        for item in page_sources:
            grade = str(item["grade"])
            key = (grade, tuple(item["pages"]))
            require(key not in checked_page_keys, f"Duplicate page-practice source map entry: {key}")
            checked_page_keys.add(key)
            blocks = practice.get(grade)
            require(isinstance(blocks, list), f"Grade {grade}: missing page-practice blocks")
            matches = [block for block in blocks if block.get("pages") == item["pages"]]
            require(len(matches) == 1, f"Grade {grade}: expected one page-practice block for {item['pages']}")
            block = matches[0]
            label = f"Grade {grade}/page-practice p. {item['printed_page']}"
            require(block.get("passageSource") == source_label(books[item["book"]], item["printed_page"]), f"{label}: incorrect passage source")
            passage = block.get("passage")
            require(nonempty_text(passage), f"{label}: missing passage")
            source = get_source(item)
            labels = item.get("attribution_headings")
            if labels:
                fragment_count += verify_attributed_sections(passage, source, labels, label)
            else:
                fragment_count += verify_fragments(passage, source, label)
            items = block.get("items")
            require(isinstance(items, list) and len(items) == item["expected_item_count"], f"{label}: unexpected item count")
            for number, entry in enumerate(items, start=1):
                # page-practice convention: prompt, correct choice, distractor,
                # explanation. The UI shuffles the two choices when rendering.
                require(isinstance(entry, list) and len(entry) == 4 and all(nonempty_text(value) for value in entry), f"{label} item {number}: expected prompt, two choices, and explanation")
                require(normalize(entry[1]).casefold() != normalize(entry[2]).casefold(), f"{label} item {number}: duplicate choices")
            page_item_count += len(items)
        require(page_item_count == 11, "Expected 11 questions across the three page-practice reading blocks")

    counts = ", ".join(f"grade {grade}={count}" for grade, count in mapping["expected_bank_counts"].items())
    print("PASS: 3 original PDFs match SHA-256, ISBN, copyright year, and page counts.")
    print(f"PASS: {counts}; {question_count} questions have two choices, valid answer indexes, and unique help IDs.")
    print(f"PASS: all {question_count} help links resolve; the 13 reading help references match their books and pages.")
    print(f"PASS: 13 bank excerpts and 3 page-practice passages ({page_item_count} questions); {fragment_count} literal fragments match the source PDFs.")
    print("Source verification completed successfully.")


def main():
    parser = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    parser.add_argument("--source-dir", type=Path, required=True, help="Directory containing the three exact original PDF filenames listed in docs/reading-source-map.json")
    parser.add_argument("--repo-dir", type=Path, default=Path(__file__).resolve().parents[1], help="Repository/review root (defaults to the parent of scripts)")
    args = parser.parse_args()
    try:
        run(args)
    except (VerificationError, OSError, KeyError, TypeError, ValueError) as exc:
        print(f"FAIL: {exc}", file=sys.stderr)
        return 1
    return 0


if __name__ == "__main__":
    sys.exit(main())
