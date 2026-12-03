# Indian History Clips — Channel Production Rules

When working on vertical cartoon shorts for the **Indian History Clips** channel, follow these non-negotiable rules:

1. **Indian History Niche Only**:
   - Every idea, script, character, setting, and prop must be rooted in **Indian History** (Ancient, Medieval, Regional Kingdoms, Mughal/Sultanate, Maratha/Rajput/Sikh/Ahom/Vijayanagara/Chola, Colonial & Freedom Struggle, Forgotten Heroes, Historical Tactics, Science & Culture).
   - Never pitch generic Western/global filler stories (no Roman soldiers, Eiffel Tower scams, etc.) even though the underlying 3D + 2D bean-head animation engine is used.

2. **Strict No-Repeat Topic Memory (`data/covered_topics.json`)**:
   - Before generating ideas or drafting a script, ALWAYS inspect `data/covered_topics.json` (via `python tools/topics.py list`).
   - NEVER suggest, pitch, or repeat any topic that has already been worked on, scripted, or rendered — **unless the user explicitly asks about that specific topic**.
   - As soon as the user picks a topic (or provides their own), immediately record it in `data/covered_topics.json` via `python tools/topics.py add` and update its `status` (`in_progress` -> `scripted` -> `rendered`) as work progresses.

3. **Bilingual Script Choice (English & Hinglish)**:
   - Before writing any script, ALWAYS ask the user to choose between **2 script languages**:
     - **English**
     - **Hinglish** (natural, conversational Roman-script Hinglish tuned for voiceover narration)
   - Only skip asking if the user already specified the language in their prompt.

4. **Visual & Audio Identity**:
   - Keep the signature look: 9:16 vertical (`1080x1920`, `30 fps`), flat 2D bean-head cartoon cards with plum outlines inside a colourful inked 3D painted world.
   - Never edit or re-time the user's voiceover; picture and SFX sync to the voiceover.
   - Verify historical facts with web search before presenting anything as true; label folklore/legends honestly as legend. No living people, no graphic violence, no partisan politics.
