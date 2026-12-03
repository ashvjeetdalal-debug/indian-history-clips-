# Indian History Clips Plugin

An Antigravity plugin for producing **9:16 vertical animated cartoon shorts on Indian History** — featuring unlimited non-repeating historical ideas, bilingual script generation (**English** & **Hinglish**), and a 3D painted world + 2D bean-head character rendering pipeline.

## Features
- **Indian History Niche Only**: Focused exclusively on documented Indian history, regional kingdoms, forgotten heroes, clever tactics, scientific milestones, and clearly labeled legends.
- **Unlimited Non-Repeating Ideas (`data/covered_topics.json` + `tools/topics.py`)**: Tracks every covered topic so the AI never repeats a topic unless explicitly asked.
- **Bilingual Script Options**: Prompts for **English** or **Hinglish** before writing each script.
- **Full 3D + 2D Rendering Kit (`skills/indian-history-short/kit/`)**: Three.js inked toon world, 2D bean-head character cards, WhisperX/silence-based timing, Playwright headless rendering, and loudness-locked audio finishing.

## Structure
```text
indian-history-clips/
├── plugin.json
├── README.md
├── assets/logo.svg
├── rules/AGENTS.md
├── data/covered_topics.json
├── tools/topics.py
└── skills/indian-history-short/
    ├── SKILL.md
    └── kit/
```

## Topic Memory CLI
```bash
python tools/topics.py list
python tools/topics.py check "Mysore Rockets"
python tools/topics.py add --title "How Rockets Beat Cavalry In Mysore" --era "1780s Mysore" --keywords "mysore,rockets,tipu" --language hinglish --status scripted
python tools/topics.py update --id "how-rockets-beat-cavalry-in-mysore" --status rendered
```
