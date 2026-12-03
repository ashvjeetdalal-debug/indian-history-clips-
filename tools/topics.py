#!/usr/bin/env python3
"""Manage covered Indian History topics to prevent repeats across sessions."""

from __future__ import annotations

import argparse
import datetime as dt
import json
import re
import sys
from pathlib import Path

DEFAULT_DB = Path(__file__).resolve().parent.parent / "data" / "covered_topics.json"


def slugify(text: str) -> str:
    slug = re.sub(r"[^a-z0-9]+", "-", text.lower()).strip("-")
    return slug or "topic"


def load_db(db_path: Path) -> dict:
    if not db_path.exists():
        return {"version": 1, "topics": []}
    with db_path.open("r", encoding="utf-8") as f:
        data = json.load(f)
    if "topics" not in data or not isinstance(data["topics"], list):
        data["topics"] = []
    return data


def save_db(db_path: Path, data: dict) -> None:
    db_path.parent.mkdir(parents=True, exist_ok=True)
    with db_path.open("w", encoding="utf-8") as f:
        json.dump(data, f, indent=2, ensure_ascii=False)
        f.write("\n")


def normalize_tokens(text: str) -> set[str]:
    stop = {"the", "a", "an", "of", "in", "on", "to", "and", "who", "how", "why", "was", "were", "when"}
    tokens = set(re.findall(r"[a-z0-9]+", text.lower()))
    return {t for t in tokens if len(t) > 2 and t not in stop}


def find_matches(data: dict, query: str) -> list[dict]:
    q_lower = query.strip().lower()
    q_slug = slugify(query)
    q_tokens = normalize_tokens(query)
    matches = []

    for item in data.get("topics", []):
        title = item.get("title", "")
        tid = item.get("id", "")
        keywords = [str(k).lower() for k in item.get("keywords", [])]
        haystack = " ".join([title.lower(), tid.lower(), *keywords])

        if q_slug == tid or (q_lower and q_lower in haystack):
            matches.append(item)
            continue

        item_tokens = normalize_tokens(haystack)
        if q_tokens and item_tokens:
            overlap = q_tokens & item_tokens
            if len(overlap) >= 2 or (len(q_tokens) == 1 and overlap):
                matches.append(item)

    return matches


def cmd_list(args: argparse.Namespace) -> int:
    data = load_db(Path(args.db))
    topics = data.get("topics", [])
    if not topics:
        print("No covered topics recorded yet.")
        return 0
    print(f"Covered topics ({len(topics)}):")
    for idx, t in enumerate(topics, 1):
        kw = ", ".join(t.get("keywords", []))
        print(
            f"{idx}. [{t.get('status', 'unknown')}] {t.get('title')} "
            f"(id={t.get('id')}, era={t.get('era', '-')}, lang={t.get('language', '-')}, keywords=[{kw}])"
        )
    return 0


def cmd_check(args: argparse.Namespace) -> int:
    data = load_db(Path(args.db))
    matches = find_matches(data, args.query)
    if not matches:
        print(f"CLEAR: '{args.query}' has not been covered yet.")
        return 0
    print(f"REPEAT_MATCH ({len(matches)}):")
    for m in matches:
        print(f"- {m.get('title')} (id={m.get('id')}, status={m.get('status')}, lang={m.get('language')})")
    return 1


def cmd_add(args: argparse.Namespace) -> int:
    db_path = Path(args.db)
    data = load_db(db_path)
    tid = args.id or slugify(args.title)
    keywords = [k.strip() for k in (args.keywords or "").split(",") if k.strip()]
    now = dt.datetime.now(dt.timezone.utc).isoformat(timespec="seconds")

    for item in data["topics"]:
        if item.get("id") == tid:
            item["title"] = args.title
            if args.era:
                item["era"] = args.era
            if keywords:
                existing = set(item.get("keywords", []))
                item["keywords"] = sorted(existing | set(keywords))
            if args.language:
                item["language"] = args.language
            if args.status:
                item["status"] = args.status
            if args.notes:
                item["notes"] = args.notes
            item["updated_at"] = now
            save_db(db_path, data)
            print(f"Updated topic: {tid}")
            return 0

    entry = {
        "id": tid,
        "title": args.title,
        "era": args.era or "Indian History",
        "keywords": keywords,
        "language": args.language or "pending",
        "status": args.status or "in_progress",
        "notes": args.notes or "",
        "created_at": now,
        "updated_at": now,
    }
    data["topics"].append(entry)
    save_db(db_path, data)
    print(f"Recorded topic: {tid}")
    return 0


def cmd_update(args: argparse.Namespace) -> int:
    db_path = Path(args.db)
    data = load_db(db_path)
    now = dt.datetime.now(dt.timezone.utc).isoformat(timespec="seconds")
    for item in data["topics"]:
        if item.get("id") == args.id:
            if args.status:
                item["status"] = args.status
            if args.language:
                item["language"] = args.language
            if args.notes:
                item["notes"] = args.notes
            item["updated_at"] = now
            save_db(db_path, data)
            print(f"Updated topic: {args.id}")
            return 0
    print(f"Topic id not found: {args.id}", file=sys.stderr)
    return 1


def main() -> int:
    parser = argparse.ArgumentParser(description="Manage covered Indian History topics.")
    parser.add_argument("--db", default=str(DEFAULT_DB), help="Path to covered_topics.json")
    sub = parser.add_subparsers(dest="cmd", required=True)

    p_list = sub.add_parser("list", help="List all covered topics")
    p_list.set_defaults(func=cmd_list)

    p_check = sub.add_parser("check", help="Check if a topic/query is already covered")
    p_check.add_argument("query", help="Topic title or keywords")
    p_check.set_defaults(func=cmd_check)

    p_add = sub.add_parser("add", help="Record a new covered topic")
    p_add.add_argument("--id", help="Optional custom slug id")
    p_add.add_argument("--title", required=True, help="Topic title")
    p_add.add_argument("--era", help="Historical era / empire / region")
    p_add.add_argument("--keywords", help="Comma-separated keywords")
    p_add.add_argument("--language", choices=["english", "hinglish", "pending"], default="pending")
    p_add.add_argument("--status", choices=["in_progress", "scripted", "rendered"], default="in_progress")
    p_add.add_argument("--notes", help="Optional notes")
    p_add.set_defaults(func=cmd_add)

    p_upd = sub.add_parser("update", help="Update an existing topic")
    p_upd.add_argument("--id", required=True, help="Topic slug id")
    p_upd.add_argument("--status", choices=["in_progress", "scripted", "rendered"])
    p_upd.add_argument("--language", choices=["english", "hinglish", "pending"])
    p_upd.add_argument("--notes")
    p_upd.set_defaults(func=cmd_update)

    args = parser.parse_args()
    return args.func(args)


if __name__ == "__main__":
    raise SystemExit(main())
