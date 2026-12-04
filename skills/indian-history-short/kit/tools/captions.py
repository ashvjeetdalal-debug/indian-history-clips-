#!/usr/bin/env python3
"""Generate Ricks-style bold word-pop ASS captions from work/words.json.

Usage:
  python3 captions.py work/words.json --out work/captions.ass --max-words 2
"""

from __future__ import annotations

import argparse
import json
from pathlib import Path


ASS_HEADER = """[Script Info]
ScriptType: v4.00+
PlayResX: 1080
PlayResY: 1920
WrapStyle: 2
ScaledBorderAndShadow: yes

[V4+ Styles]
Format: Name, Fontname, Fontsize, PrimaryColour, SecondaryColour, OutlineColour, BackColour, Bold, Italic, Underline, StrikeOut, ScaleX, ScaleY, Spacing, Angle, BorderStyle, Outline, Shadow, Alignment, MarginL, MarginR, MarginV, Encoding
Style: Pop,Arial Black,76,&H00FFFFFF,&H000000FF,&H00000000,&H80000000,-1,0,0,0,100,100,0,0,1,7,3,2,60,60,440,1

[Events]
Format: Layer, Start, End, Style, Name, MarginL, MarginR, MarginV, Effect, Text
"""


def fmt_time(sec: float) -> str:
    sec = max(0.0, sec)
    h = int(sec // 3600)
    m = int((sec % 3600) // 60)
    s = int(sec % 60)
    cs = int(round((sec - int(sec)) * 100))
    if cs == 100:
        s += 1
        cs = 0
    return f"{h}:{m:02d}:{s:02d}.{cs:02d}"


def group_words(words: list[dict], max_words: int = 2, max_chars: int = 16) -> list[tuple[float, float, str]]:
    chunks: list[tuple[float, float, str]] = []
    cur: list[dict] = []
    for w in words:
        text = str(w.get("w", "")).strip()
        if not text:
            continue
        cur.append(w)
        joined = " ".join(str(x["w"]).strip() for x in cur)
        ends_sent = text.endswith((".", "!", "?", ",", ";", ":"))
        if len(cur) >= max_words or len(joined) >= max_chars or ends_sent:
            chunks.append((float(cur[0]["s"]), float(cur[-1]["e"]), joined))
            cur = []
    if cur:
        joined = " ".join(str(x["w"]).strip() for x in cur)
        chunks.append((float(cur[0]["s"]), float(cur[-1]["e"]), joined))
    return chunks


def main() -> int:
    p = argparse.ArgumentParser(description="Build bold word-pop ASS captions.")
    p.add_argument("words_json", help="Path to work/words.json")
    p.add_argument("--out", default="work/captions.ass", help="Output .ass file")
    p.add_argument("--max-words", type=int, default=2, help="Max words per pop")
    args = p.parse_args()

    words = json.loads(Path(args.words_json).read_text(encoding="utf-8"))
    chunks = group_words(words, max_words=args.max_words)

    lines = [ASS_HEADER]
    for i, (s, e, text) in enumerate(chunks):
        next_s = chunks[i + 1][0] if i + 1 < len(chunks) else e + 0.15
        end = min(max(e, s + 0.12), next_s)
        safe = text.replace("{", "(").replace("}", ")")
        anim = r"{\fscx92\fscy92\t(0,55,\fscx106\fscy106)\t(55,110,\fscx100\fscy100)}"
        lines.append(f"Dialogue: 0,{fmt_time(s)},{fmt_time(end)},Pop,,0,0,0,,{anim}{safe}\n")

    out_path = Path(args.out)
    out_path.parent.mkdir(parents=True, exist_ok=True)
    out_path.write_text("".join(lines), encoding="utf-8")
    print(f"Wrote {len(chunks)} word-pop captions -> {out_path}")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
