---
name: indian-history-short
description: Make a 9:16 vertical animated cartoon short on Indian History. Generates unlimited non-repeating Indian History ideas, writes scripts in English or Hinglish, and turns the user's voiceover into a finished MP4 with a 3D painted world, 2D bean-head characters, music, and SFX. Use for any Indian History short or animated story video request.
---

# Indian History Clips: idea → script (English/Hinglish) → voiceover → finished MP4

The look: flat 2D bean-head cartoon characters (canvas-drawn "cards" with plum outlines) in a colourful 3D painted world with black ink outlines, painted textures, depth-of-field and gliding cameras — adapted for **Indian History** (forts, palaces, ghats, stepwells, bazaars, battlefields, royal courts, ancient observatories). The output is `1080x1920`, `30 fps`, exactly as long as the voiceover. The user's voice is unchanged. Music bed and SFX sit at **50 % of the voice level**.

## Non-Negotiable Rules
- **Indian History Only**: Every idea, script, character, and world must come from Indian History. Never suggest generic Western/global filler stories.
- **Zero Topic Repeats**: Always check the plugin's `data/covered_topics.json` using `tools/topics.py` BEFORE generating ideas or starting a script. Never suggest or repeat a covered topic **unless the user explicitly asks about that topic**.
- **Bilingual Script Choice**: Always offer/ask for **2 script language options** — **English** or **Hinglish** — before drafting the script (unless the user already specified one).
- **Originality & Accuracy**: Stories, characters, and shots are always original. Never copy another creator shot-for-shot. Verify facts with web search before presenting anything as true; label folklore/legends honestly as legend.
- **No living people, no brand logos, no graphic gore, no partisan politics.**
- **No captions** unless the user asks. Diegetic text (carved inscriptions, royal seals, maps, signs) is fine and must read correctly (not mirrored).
- **Never edit or re-time the voice.** Visual reactions land `0–3` frames before their word.
- **Audio levels**: Music bed at 50 % of voice level (`-6 dB` gated RMS), SFX at 50 % or slightly less with peaks capped. Mix with `mix.py` (or `audio.py` + `finish.sh`), never by hand.

## Topic Memory Setup (Run First)
Locate the plugin root (the parent folder containing `data/covered_topics.json` and `tools/topics.py`) and list covered topics:
```bash
python "<plugin_root>/tools/topics.py" list
```
Use `check` before pitching any idea, `add` as soon as the user picks or gives a topic, and `update` when scripting/rendering finishes.

---

## Stage 1: Intake (always first)
First run `python "<plugin_root>/tools/topics.py" list` silently so you know every topic already covered.
If an audio file is already attached, record the topic (if known) and skip to Stage 4. If a script was also given, use it for timing.

Otherwise use `ask_question` (or plain text if unavailable) to ask:
1. **"Where are you starting from?"**
   - **Need Indian History ideas and a script** (Recommended) → go to Stage 2
   - **I have a script, need the voiceover** → go to Stage 3 (check/tighten script in chosen language)
   - **Voiceover ready** → ask for upload + script text, then go to Stage 4
2. **"Which script language do you want?"** (skip only if they already stated it or already have voiceover)
   - **Hinglish** (Natural spoken Hinglish for narration)
   - **English** (Crisp spoken English)
3. Also confirm target length if not stated (default **50–65 s** matching the reference pacing; **20–30 s** also allowed).

---

## Stage 2: Unlimited Indian History Ideas (Zero Repeats)
Generate **10 fresh Indian History ideas** in one numbered reply, and tell the user they can reply with a number (or **"more"** for another 10 unlimited ideas — never repeating anything in `covered_topics.json` or earlier batches).

### How to keep ideas unlimited & non-repeating
1. Read `covered_topics.json` via `tools/topics.py list`.
2. Brainstorm across diverse Indian eras, regions, and themes so batches never feel repetitive:
   - **Ancient**: Indus Valley engineering, Mauryan spies/Chanakya, Ashoka's edicts, Gupta science/Aryabhata/Sushruta, Sangam age.
   - **Southern & Eastern Empires**: Chola naval expeditions, Pallava/Pandya stories, Vijayanagara court wit/architecture, Ahom resistance (Lachit Borphukan), Kalinga.
   - **Medieval & Early Modern**: Rajputana forts & tactics, Maratha guerrilla forts/navy (Shivaji, Kanhoji Angre), Sikh history, Rani Abbakka, Rani Durgavati, Razia Sultan, Mughal court oddities/inventions, Mysore rockets.
   - **Colonial & Forgotten Incidents**: 1857 sparks, postal/railway oddities, weird colonial laws & clever Indian loopholes, unsung revolutionaries, princely state quirks, scientific breakthroughs (J.C. Bose, Ramanujan, C.V. Raman).
3. Run `python "<plugin_root>/tools/topics.py" check "<candidate title or keywords>"` for candidates if unsure. If `REPEAT_MATCH` is returned, discard and replace it (unless the user explicitly requested that topic).
4. Verify key historical facts with `search_web` before offering any idea as documented history.

### Format for each of the 10 ideas
- **Title** (5–8 words, curiosity-driven, e.g. *"The Fort That Moved Every Night"* or *"How Rockets Beat Cavalry In Mysore"*).
- **Era & Region** (e.g., *1780s, Mysore* or *1025 CE, Chola Empire*).
- **Hook line**: First spoken sentence — a paradox or shocking fact (*"A king built a floating army to tax the ocean."*).
- **The twist**: One line — the ironic payoff that ends the video.
- **Why it animates well**: 2–3 big visual moments (a trapdoor, a disguised merchant, a rocket volley, a collapsing bridge).
- **True or legend**: Plainly state whether it is documented history, a disputed account, or folklore/legend.

---

## Stage 3: Script (English or Hinglish) + Topic Lock
As soon as the user picks an idea (or gives their own topic):
1. **Lock the topic immediately** so it is never repeated in future runs:
   ```bash
   python "<plugin_root>/tools/topics.py" add --title "<Topic Title>" --era "<Era>" --keywords "<k1,k2,k3>" --language "<english|hinglish>" --status "scripted"
   ```
2. If the user hasn't picked **English** or **Hinglish** yet, ask them with `ask_question` before writing.

### Script Structure (50–65 s ≈ 185–240 words default; 20 s ≈ 75 words, 30 s ≈ 110 words; ~3.7 words/s, no intro/outro)
1. **Hook** (sentence 1, no setup): the absurd/surprising historical fact.
2. **Setting** (1–2 lines): when, where in India, who, one concrete visual detail.
3. **Escalation** (2–4 beats, each bigger): rivals mock or underestimate; include one dry exaggeration joke.
4. **Pivot**: *"But when..."* / *"You see,"* (English) or *"Par jab..."* / *"Asal mein..."* (Hinglish) reveals the clever mechanism.
5. **Twist / Payoff**: short, ironic, and the final words of the video.

### Language-Specific Writing Rules
- **English**: Plain spoken English, contractions, 8–15 word sentences, numbers written as words (*"three hundred"*), never describe what the viewer already sees.
- **Hinglish**: Natural spoken Roman-script Hinglish (everyday Delhi/Mumbai storytelling tone, e.g., *"Socho, solah sau chiyasi mein ek aam sa dikhne wala killa..."*), NO stiff textbook Hindi, NO Devanagari script unless user asks, numbers written as spoken words (*"teen sau"*, *"ek hazaar"*), 8–15 word punchy sentences, easy for TTS/voiceover to pronounce cleanly.

### Reply Format
- The script in a copyable code block, with word count and estimated duration.
- A one-paragraph visual plan (Indian historical settings + shots you'll animate).
- Recording tips: one steady, warm narrator voice; ElevenLabs works well (speed `1.05–1.1`, stability `45–55 %`; for Hinglish use ElevenLabs Multilingual v2 with a natural Indian/neutral voice). Export `.mp3` or `.wav` without music, natural pauses at sentence ends.
- The ask: **"Upload the voiceover when it's ready and I'll make the full video."**

---

## Stage 4: Build the Video (after voiceover is uploaded)
Proceed end-to-end without stopping (ask only if timing cannot be resolved).

### 4.0 Setup the kit
The kit lives inside this skill folder at `kit/`. Treat `kit/` as read-only and copy into a working project folder:
- On bash/Git Bash/WSL: `bash "<skill_dir>/kit/tools/setup.sh" ~/shorts/<slug>`
- On Windows PowerShell if bash is unavailable, copy `kit/engine/*`, `kit/tools/*`, and `kit/example/soldier/{story.js,audio.py}` into the project dir, install `three@0.160.0` into `web/lib/three.module.js`, strip `toon.ts` via Node 22 `module.stripTypeScriptTypes`, and link Playwright.
- Requirements: Node 22.6+, Python 3 with `numpy` + `Pillow`, `ffmpeg`, Playwright Chromium (`--use-angle=swiftshader --enable-unsafe-swiftshader --ignore-gpu-blocklist`).

### 4.1 Timing
Run `python timing.py voice.mp3 script.txt --out work`. Check `work/phrases.json` so pauses land at sentence ends. `total_frames = round(duration * 30)`.

### 4.2 Shot Plan (`work/PLAN.md` before code)
One row per shot: frames, words, Indian historical setting, light, camera move, characters/poses/expressions, effects, SFX cue.
- Frame 0 is the hook image.
- Vary shot sizes (hook MCU → wide fort/court reveal → two-shot → insert close-up on prop → reaction close-up → payoff).
- Twist line gets a sting (music stops, low hit, push-in with roll).

### 4.3 World (`web/main.js` + `web/sets.js` + `story.js` `buildWorld`)
`setup.sh` installs the Ricks-grade Indian starter (`starter_main.js` -> `web/main.js`, `starter_story.js` -> `web/story.js`, plus `web/sets.js`). Never fall back to bare boxes — build rich, layered Indian historical scenes using `sets.js` (`buildFortGate`, `buildDarbarTent`, `buildLeafyTree`, `buildWoodenCart`, `buildLantern`, `buildThrone`, `buildChhatri`, `buildSignboard`), `RICKS_LIGHTS` (`day`, `golden`, `nightCamp`, `stormBlue`, `darbarTorch`), and atmosphere helpers (`addGrassPatch`, `addSunBeam`, `addCampfire`, `addRain`, `addTrajectory`) inside `buildWorld(...)` in `story.js`.
- Build Indian historical architecture from primitives with painted canvas textures (`paint.js`: `planks`, `beam`, `rotten`, `stone`, `mossy`, `grass`, `dirt`, `plaster`, `roof`, `marble`, `banner`, `helmetInside`, `radial` — plus **`sandstone`, `cobble`, `carpet`, `tentFabric`, `strata`, `parchmentDoc`, `mapTable`** for fort walls, courtyards, royal darbar tents, underground tunnel cutaways, royal farmans, and overhead campaign maps). Write new painters in the same flat-with-dark-seams style.
- Use `tbox` for constant texel density, a 2-step toon gradient, and fog = horizon colour.
- Background: hills (half-buried spheres), mountains (cones + snow caps), banyan/cypress/pine/palm trees, distant forts/houses, painted cloud billboards, and `addGrassPatch` / `addCampfire` / `addSunBeam` / `addRain` where the story calls for them.
- Set pieces (collapses, falls, doors, trapdoors) are pivoted groups driven by `0..1` progress from `worldAt(f)`, with eased and staggered parts.
- Curved diegetic text (inscriptions, royal seals, signs) uses planar UVs. Check it isn't mirrored.

### 4.4 Cast (`web/roman.js` → `web/toon.js`)
- `romanFront(p, outfitKey, opts)` draws on a `600x1000` design canvas with soles at `y=975`. The card is `2.25 m` tall, so `1 unit = 0.00225 m`.
- Use or extend the built-in Indian historical `OUTFITS` (`dhoti_kurta`, `rajput_king`, `maratha_armor`, `mughal_courtier`, `scholar_monk`, `british_officer`, `village_artisan`) plus `turban` (pagdi/safa), `crown` (mukut), `tilak`, `sit: true` (seated on throne/bed/ledge), `sweat: true`, and `alpha` (ghosted flashback/crowd overlays in `actorsAt`).
- Arm poses: `hang, spear, point, up, wave, hip, belly, temple (+swirl), lift, reach (+lift), cheek, shield, cross, thumb`.
- Expressions: the `toon.ts` `FACE` set plus `snore, stubborn, squint, panic, angry, smug`. Extend `FACE` for more.
- VFX cards: `fxZ`, `fxLeaf`, `fxDust`, `fxDrip`, `fxWood`, plus **`fxShockwave`**, **`fxSpark`**, and **`fxShine`**.
- Rebuild after edits with `cat web/toonbase.js web/roman.js > web/toon.js` (or concatenate via Node/Python on Windows). Render a character test sheet before using new designs.
- Billboards turn on yaw only, get a contact blob and an alpha-tested shadow, and are never inked by the world pass.
- Build card keys from `q()`-rounded values (so the canvas redraws only on visible change).
- A detached part (e.g. a lifted helmet/turban/crown) is its own card, aligned with `headCenter(seed)`: `y = DECK + (partY − hc) × 0.00225`.

### 4.5 Motion: smooth and alive (`web/motion.js`)
- **Cameras**: `camFromKeys(keys, f, {kicks})` with `impactKick(f0, amp)` for 7-frame impact shakes and `flashAt(f, f0, dur)` for `4–6` frame transition flashes. Use `scope: true` on `camAt(f)`/`worldAt(f)` for circular spyglass/telescope POVs. Use smootherstep glides (`18–45 f`), `easeOut` for reveals and whips, and `path` via-points (Catmull-Rom) for curved moves. Every hold creeps and nothing is static for `4+` frames (`~0.9–1.5 s` per visual beat). Use `3–5°` rolls on drama.
- **Continuity**: prefer continuous moves (pull back from a close-up into the wide, rack focus, crane through the courtyard, push into an object). Hard cut only on place or time jumps, with a `6-frame` white flash (`flashAt`).
- **Characters never freeze**: apply `idle(f, seed)` to every card, `blinkAt` blinks, `crowdMarch(...)` for staggered marching Indian armies/courtiers, and head bobs on stressed words.
- **Actions**: anticipation → `back` overshoot → `spring` settle. A stamp is a 2-frame dip + dust puff + kick. Laughs are an alternating tilt + bob.
- **Secondary motion**: banner cloth waves, leaves/dust/drips/smoke/sparks/Zzz effect cards, flowing river water. Something always moves.
- **Walks**: `walk()` gives distance + step phase. Feet planted, bob `3–7 %`.
- **Lens**: DOF on close-ups and mediums (`cInf 8–14 px`), focus on the eyes. Wides are sharp. Racks take `~14 f`.

### 4.6 Look check (before the full render)
Render stills at each shot's middle plus the transitions and key actions: `node render.mjs stills/a "5,40,..."` then `python sheet.py stills/a stills/sheet_a.jpg`. Look at the sheet and fix these traps:
- **Narrow vertical frame**: horizontal half-width = `d·tan(hfov/2)`, with `hfov = 2·atan(tan(vfov/2)·0.5625)`. At `4 m` and `fov 40` that is `±0.8 m`, so stage characters in depth.
- Railings or posts across faces (camera inside the rail or `~2.5 m` up). The camera path through forts, roofs or bushes. Foreground props under `~2 m` away. The hero hidden behind a pillar.
- Mirrored text. A detached-part card offset the wrong way.
- Extrude material groups: `0 = caps`, `1 = sides+top`.
- Missing ink: debug the edge-only output. Ink radius `~2.5 px` at 1080. The sky counts as far depth, not a card.
Send the sheet to the user with a one-line shot summary, then start the full render.

### 4.7 Sound (`audio.py` → stems → `mix.py`)
Rewrite the cue table for the story; the synths stay. `audio.py` writes only stems (`music.wav`, `sfx.wav`).
- Music: a short rhythmic loop (percussion/tabla/dhol/kick-snare, plucked bass, brass/drone pad). It stops at the twist line, then a low drone continues.
- SFX on events (in `frames/30`): whooshes on big moves, thunk on stamps, rumble+crash on collapses, scrape on metal, ting on reveals, sting on the twist, creaks, snap, splash, snore, leaves, water ambience.
- Mix with `python mix.py voice.mp3 music.wav sfx.wav`. It sets music to exactly `50 %` of the voice's gated RMS (`−6 dB`) and SFX to `50 %` with peaks capped at `0.7×` the voice peak. Confirm music shows `−6.0 dB` vs voice and SFX is at or below that.
- Lock picture timing before making sound. Any timing change means re-running `audio.py` and `mix.py`.

### 4.8 Render + finish
- Run `node render.mjs frames "0-<N-1>"` in the background (`RESUME=1` continues after an interruption). Don't run heavy Python at the same time on small machines.
- Run `bash finish.sh "<Title>"` (or `CAPTIONS=1 bash finish.sh "<Title>"` for Ricks-style bold word-pop captions via `captions.py`). It applies one linear gain to about `−14 LUFS` plus a `−1 dBFS` peak limiter, encodes H.264 CRF 17 + AAC, runs freeze/black and loudness QA, and writes `out/qa_sheet.jpg`. Look at the sheet — frozen spans `≥0.4 s` or black frames need a fix.
- See `references/RICKS_STYLE_UPGRADE.md` for reference-derived shot recipes (low-angle prop POV, cutaway tunnels, ghosted flashbacks, shockwaves).
- Update topic status:
  ```bash
  python "<plugin_root>/tools/topics.py" update --id "<topic-id>" --status "rendered"
  ```
- Deliver the MP4 and a few lines on what each shot shows. Offer captions, tweaks, or the next non-repeating Indian History idea!

---

## Engine gotchas (kept in the kit; keep them if rebuilding)
- `#include <fog_vertex>` / `<fog_fragment>` go on their own lines.
- The final pass writes `linearToOutputTexel(...)` (render targets are linear HalfFloat).
- The normal+depth pass swaps materials per mesh: world → normal/depth, cards → alpha-tested mask (`rgb 0, a = depth`), blobs/clouds/sky hidden, water → flat normal. Fog and shadows are off during it.
- Ink goes on the near side of depth jumps only. Creases come from the normal dot. Card neighbours are skipped. Ink fades at `~140–520 m`.
- DOF: 48 taps with a per-sample CoC test (no foreground bleed).
- The sun comes from az/el per light preset. The shadow camera is centred on each shot's action.

## Architecture (reference for editing the kit)
- `web/index.html` loads `main.js` (ES module) over a local HTTP server.
- `main.js`: renderer, toon materials, world, cards (`1200x2000` CanvasTexture planes, origin at soles), passes colour (RT samples 4) → normal/depth → ink+grade (saturation, gain/lift, vignette, flash) → DOF to screen. Exposes `window.renderFrame(f)` and `window.ready`.
- `story.js` exports `SHOTS`, `shotAt`, `camAt`, `dofAt`, `LIGHTS`/`lightFor`, `worldAt`, `actorsAt(f, T)`, `fxAt(f, T)`. All are pure functions of the frame.
- `render.mjs`: Playwright → `renderFrame(f)` → `toDataURL('image/jpeg', .95)` → `frames/f0000.jpg`.
- `mix.py`: gated-RMS level lock (music and SFX at `50 %` of the voice). `finish.sh`: linear loudness gain, limiter, encode, QA.
- Characters: the Pen API from `mromidev/claude-animated-shorts` `templates/bridge/toon.ts` (vendored at `kit/vendor/toon.ts`), extended in the same module scope by the cast file.
