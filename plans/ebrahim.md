# Ebrahim: Game flow

> Part of the [Fallacy Spotter build plan](../PLAN.md). Read §1–§5 there first: the goal, the shared contracts and how a round works.
> You use an AI coding agent.

## Your role
Turn the existing screens into the game:
- the title screen becomes onboarding
- the teach page runs the rounds
- the report page shows the results

**Don't add new routes or rename anything.** Adapt what's already there.

## Files you own
Your AI agent should only edit these:

- `src/routes/index.tsx` (title screen and onboarding)
- `src/routes/teach.$topic.tsx` (the rounds)
- `src/routes/report.$topic.tsx` (results)
- `src/routes/learn.$topic.tsx` (only checks and small fixes)
- `src/lib/session.ts`, `src/lib/session-context.tsx`, `src/test/session.test.ts`
- `src/components/tb/Charts.tsx` (only to hide 2 bars)

Don't touch `AGENTS.md`, other shared components, or other people's files.

## Tasks

### 0:00–0:20
- [ ] Read `teach.$topic.tsx` and `session.ts` so you know the current flow.
- [ ] Agree the [§4 contracts](../PLAN.md#4-shared-contracts-agree-in-the-first-20-minutes).

### 0:20–0:50: Onboarding on the existing title screen (`index.tsx`)
- [ ] Add an **age band** picker: Junior (8–12) or Standard (13+).
- [ ] Add a **character** picker, filtered by `ageBands` and reusing the existing `Companion` sprites.
- [ ] Change the text to match the game: "Spot the fallacy…".
- [ ] Keep **Press start**, which goes to `/map` (Themed mode). Add a **Random** button that goes to `/teach/random` (Standard mode).
- [ ] Save the profile (`ageBand`, `characterId`) in `session-context.tsx` under its own localStorage key.
- [ ] Until Shayan's content lands, use placeholder data shaped like the §4 types.

### 0:50–1:50: Game logic and rounds
- [ ] Add pure helpers to `session.ts`, with tests in `session.test.ts`:
  - `nextStatement(statements, seen, ageBand, theme)`: an unseen statement for that age band and theme. `random` means any theme.
  - `keywordAssess(statement, transcript)`: accuracy if any alias of the correct fallacy appears, clarity if the answer mentions words from `flaw`. **Amin needs this by 1:30** as the scoring fallback, and demo mode uses it.
  - `roundsToReport(rounds, fallacies)`: builds the existing `Report` type.
    - `overall` is the percentage of rounds passed.
    - `categories.accuracy` and `categories.clarity` are percentages. `depth` and `examples` are 0.
    - `explained` is the fallacies spotted, and `missing` is the fallacies missed.
    - `struggles` is the user's quote plus the feedback.
    - `concepts` is the 6 fallacies on the skill tree.
- [ ] **`teach.$topic.tsx`: keep the encounter screen as it is.**
  - Use the character picked at onboarding. Fall back to `getCharacterForTopic` when none has been picked.
  - Loop through **3 statements**: show "Round x / 3", start a voice round, show a pass/fail banner and a **Next** button.
  - Keep the typed-answer box and **Play next demo line** for demo mode, scored by `keywordAssess`.
  - **Finish** keeps today's flow: `assessment.assess()`, then `saveAttempt()` with `rounds`, then `/report/$topic`.
  - Call only `src/services` and `use-live-voice.ts`, never ElevenLabs directly.
- [ ] **1:50 checkpoint:** a full attempt works in demo mode, and by voice once Amin's hook lands.

### 1:50–2:30: Results and polish
- [ ] `report.$topic.tsx`:
  - Change the labels so they're about fallacies, for example "Fallacies spotted" and "Still to master".
  - Point the call-to-action button at the attempt-2 rematch (`/teach/$topic?attempt=2`) instead of `/review`.
- [ ] `Charts.tsx`: hide the depth and examples bars.
- [ ] `learn.$topic.tsx`: check that the fallacy guide shows correctly without animations.
- [ ] Junior band: show `juniorName` for fallacies wherever they appear.
- [ ] Make sure the existing tests still pass (`session`, `training`, `app-routing`).

### 2:30–3:00: Freeze and stretch
- [ ] Bug fixes only, unless Aamir's test run #2 passes.
- [ ] Stretch: Challenge mode UI with Shayan.
  - café background audio on the teach page
  - other characters' speech bubbles with pre-generated distractor lines
  - `EncounterScene` stays presentation-only, and scoring doesn't change

## Hand-offs

| You need | From | By |
|---|---|---|
| Contract types committed | Shayan | 0:20 |
| `statements.json`, `fallacies.ts`, `characters.ts` with real content | Shayan | 1:00 |
| `use-live-voice.ts` with `conversationId` | Amin | 1:50 |
| `assessment.assessRound()` | Amin | 2:30 (use `keywordAssess` until then) |

| You give | To | By |
|---|---|---|
| `keywordAssess()` | Amin | **1:30** |
| `roundsToReport()` | Amin | 1:50 |
| A screen Aamir can test end to end | Aamir | 1:50 |

## Done when
- Title-screen onboarding, then 3 rounds, then the report, then the rematch all work, in demo mode and by voice.
- Themed (map), Random and Junior filtering work.
- No routes were renamed, and the existing tests plus the new helper tests pass.
