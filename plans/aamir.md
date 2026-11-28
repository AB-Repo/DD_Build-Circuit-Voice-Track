# Aamir: Product, content & testing

> Part of the [Fallacy Spotter build plan](../PLAN.md). Read §1–§5 there first: the goal, the shared contracts and how a round works.
> **No coding needed.** You work in a shared Google Sheet and Doc, the ElevenLabs dashboard (alongside Amin), Chrome, and GitHub Issues. Shayan's AI agent turns your sheet into the app's data files.

## Your role
- **Run the plan.** Lead the kickoff, keep time and call the checkpoints.
- **Own the content.** Write the fallacies, characters, fallacy guide and statements, and check every source.
- **Write the agent prompt:** the character persona, the scoring rubric and the feedback wording.
- **Test.** Run the checklist at each checkpoint and file bugs.
- **Own the demo.** Write the demo script and pitch, and present.

## Tasks

### 0:00–0:20: Kickoff
- [ ] Get the team to agree the [§4 contracts](../PLAN.md#4-shared-contracts-agree-in-the-first-20-minutes), the **6 fallacies** and the **6 themes**. Suggested:
  - **Fallacies:** ad hominem, straw man, false dilemma, slippery slope, hasty generalisation, bandwagon.
  - **Themes:** sport, school, science, money, tech, news.
- [ ] Make sure everyone has repo access and the ElevenLabs keys.
- [ ] **Keep time for the whole build:** call the 0:50, 1:50 and 2:30 checkpoints.

### 0:20–0:50: Content sheet + voices
- [ ] Create the shared sheet. Each tab matches an app file, so **keep the columns exactly as written below.**

  | Tab | Becomes | Columns |
  |---|---|---|
  | `themes` | `topics.ts` | id, title, description, emoji, difficulty, minutes |
  | `characters` | `characters.ts` | id (`pip`, `bram`, `sylva` or `orion`), ageBands (`junior` and/or `standard`), personality, speech, greeting, rematchGreeting |
  | `fallacies` | `fallacies.ts` | id, name, juniorName, definition, aliases (the ways people might say it) |
  | `guide` | `training.ts` | one row per fallacy: title, explanation, example, question, choice1, choice2, choice3, correct (1–3), feedback, hint |
  | `statements` | `statements.json` | id, theme, ageBand, fallacy, text (20–40 words), flaw (which step is faulty and why), realBasis (the real fact), sourceUrl |

- [ ] **Write the first 6 statements,** then tell Shayan to convert them.
- [ ] Pick a voice for each character in the ElevenLabs voice library, with Amin.

### 0:50–1:00: Agent prompt (hand it to Amin at 1:00)
Write it in the shared Doc. Cover:
- [ ] **Persona:** stay in character, keep it short, be friendly.
- [ ] **Role:** you are judging, not lecturing. Read the statement, then listen.
- [ ] **Accuracy rubric:** did they name `{{correct_fallacy}}`? Synonyms and the junior name count.
- [ ] **Clarity rubric:** did they point at the faulty step and say why it doesn't follow?
- [ ] **Feedback wording:**
  - pass: congratulate them
  - wrong fallacy: say so and name the right one
  - right fallacy but unclear: say what was missing
  - both wrong: give the answer and explain it using `{{flaw}}`
- [ ] **Junior band:** simpler words, and use the junior fallacy names.

### 1:00–1:50: Fill and check the content
- [ ] Get the statements up to **24** (12 minimum).
  - Cover both age bands, all 6 fallacies and all 6 themes (at least the 2 used in the demo).
  - Junior statements use only child-appropriate settings: school, sport, games, animals.
- [ ] **Open every `sourceUrl` and check that the real fact is correct.** If you can't check it, delete the row.
- [ ] Fill the `guide` tab: one step per fallacy.
- [ ] Write `docs/test-checklist.md` using GitHub's web editor (see below).

### 1:50: Test run #1
- [ ] Run the checklist in Chrome.
- [ ] File each bug as a GitHub Issue with steps to reproduce and an owner (Shayan, Amin or Ebrahim).

### 1:50–2:30: Demo prep
- [ ] Re-test the fixes.
- [ ] Write `docs/demo-script.md`:
  - the exact path: age band, character, theme, which statements
  - one pass and one fail on purpose
  - the backup run in demo mode (no keys)
  - what's planned next (PLAN.md §8)
- [ ] Write the pitch.
- [ ] If there's time for the Challenge mode stretch goal: write 3–4 distracting café comments for the other characters.

### 2:30: Test run #2 and code freeze
- [ ] Run the full checklist again.
- [ ] **Approve the code freeze,** or name the blockers.

### 2:30–3:00: Rehearse
- [ ] Do two full rehearsals: one live and one in demo mode. Present or drive the demo.

## Test checklist (put this in `docs/test-checklist.md`)
- [ ] `npm run dev` starts (ask Shayan) and the title screen loads.
- [ ] Onboarding: the age band and character pickers work, and only characters for that band are shown.
- [ ] **Press start** → map → pick a theme → only that theme's statements appear.
- [ ] **Random** mixes themes.
- [ ] Voice round: the character reads the statement, listens, gives feedback and ends the call.
- [ ] Mic permission is blocked (a clear error shows), then allowed (it works).
- [ ] Muting and unmuting work, and the mic level bar moves.
- [ ] A wrong fallacy fails on **accuracy**.
- [ ] The right fallacy with no explanation fails on **clarity**.
- [ ] The right fallacy with a clear reason **passes**.
- [ ] The Junior band shows junior fallacy names and simpler statements.
- [ ] After 3 rounds, the report shows the score, accuracy and clarity, and spotted and missed fallacies.
- [ ] The rematch gives 3 **new** statements.
- [ ] Demo mode works with no keys: typed answers are scored.
- [ ] The layout works on a phone-width screen (Chrome DevTools, 390 px).
- [ ] Every statement shown has a real, checked source.

## Hand-offs

| You give | To | By |
|---|---|---|
| Agreed fallacies and themes | Everyone | 0:20 |
| Content sheet (first 6 statements) | Shayan | 0:50 |
| Voices chosen | Amin | 0:50 |
| Agent prompt | Amin | **1:00** |
| Full content sheet (24 statements, sources checked) | Shayan | 1:50 |
| Bug issues with owners | Everyone | 1:50 and 2:30 |

| You need | From | By |
|---|---|---|
| A testable build | Shayan and Ebrahim | 1:50 |

## Done when
- Every statement in the app has a source you've checked.
- The test checklist passes in both live and demo modes.
- The demo script and pitch are written and rehearsed twice.
