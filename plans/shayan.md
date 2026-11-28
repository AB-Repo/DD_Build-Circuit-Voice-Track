# Shayan: Platform & content files

> Part of the [Fallacy Spotter build plan](../PLAN.md). Read §1–§5 there first: the goal, the shared contracts and how a round works.
> You use an AI coding agent. You own the repo, the Lovable link and merging.

## Your role
- Remove Lovable's leftovers so the app runs locally.
- Turn Aamir's content sheet into the existing data files.
- Merge everyone's PRs and keep `main` working.

## Files you own
Your AI agent should only edit these:

- `package.json`, `vite.config.ts`, `.env.example`
- `src/server.ts`, `src/start.ts`, `src/routes/__root.tsx`
- `README.md`, `.lovable/`
- Content files:
  - `src/data/topics.ts`, `characters.ts`, `training.ts`, `lessons.ts`, `demo.ts`
  - `src/data/fallacies.ts` (new) and `src/data/statements.json` (new)

**Not yours, and nobody's in this plan:** `AGENTS.md`. Don't edit it.

## Before anyone pushes
- [ ] Disconnect the repo from Lovable in Lovable's project settings. While it's connected, every push to `main` syncs back into Lovable.
- [ ] Remind the team: never force-push or rewrite `main`. Use short-lived branches and PRs, which you merge.
- [ ] Make sure everyone uses npm.

## Tasks

### 0:00–0:20: Contracts
- [ ] Once the team agrees them, commit the [§4 types](../PLAN.md#4-shared-contracts-agree-in-the-first-20-minutes):
  - the types in `fallacies.ts`
  - `ageBands` on `Character`
  - `rounds?` on `Attempt`
  - `assessRound` on `AssessmentService`

### 0:20–0:50: Remove the Lovable artifacts (everyone depends on this)
- [ ] Delete `.lovable/`.
- [ ] Delete `src/lib/lovable-error-reporting.ts` and its use in `__root.tsx`.
- [ ] Delete `live-vite-plugin.ts` and its line in `vite.config.ts`.
- [ ] Remove the `/api/live` branch and the Lovable comments in `src/server.ts`. Remove the Lovable Cloud comment in `src/start.ts`.
- [ ] Fix the `@Lovable` meta tag and the page title in `__root.tsx`.
- [ ] Replace `@lovable.dev/vite-tanstack-config` with an explicit Vite config: TanStack Start (server entry `server`), React, Tailwind and tsconfig-paths, with Nitro set to a Node preset for `build`.
  - **Timebox it to 30 minutes.** If it fights back, keep the package: it works locally, and you can swap it after the demo.
- [ ] Remove the `ai` and `@ai-sdk/openai` packages once nothing imports them. Coordinate with Amin, who rewrites the files that import them.
- [ ] `npm run dev`, `npm test` and `npm run lint` all pass, with voice turned off until Amin's work lands.
- [ ] **0:50 checkpoint:** merge the de-Lovable branch and tell everyone to rebase.

### 0:50–1:50: Turn Aamir's sheet into code
Have your agent rewrite the content of the existing files. **Change the content, not the types.**

- [ ] `topics.ts`: the 6 themes (`sport`, `school`, `science`, `money`, `tech`, `news`).
- [ ] `characters.ts`: `ageBands`, personas and greetings for Pip, Bram, Sylva and Orion.
- [ ] `training.ts`: one fallacy-guide step per fallacy.
- [ ] `lessons.ts`: a short fallacy intro.
- [ ] `demo.ts`: a scripted demo attempt (3 statements with sample answers) and the sample reports.
- [ ] `fallacies.ts` and `statements.json`.
- [ ] Add a small test that every statement has a valid fallacy, theme, age band and `sourceUrl`.
- [ ] Re-run the conversion whenever Aamir adds rows. Aim for 24 statements, with 12 at minimum.
- [ ] Rewrite `README.md`: setup, env vars and scripts.

### 1:50–2:30: Integrate
- [ ] Merge PRs from Amin and Ebrahim.
- [ ] Run the full loop end to end.
- [ ] Fix the bugs Aamir files.

### 2:30–3:00: Freeze and stretch
- [ ] Bug fixes only, unless Aamir's test run #2 passes.
- [ ] Stretch: lead Challenge mode with Ebrahim (café audio plus pre-generated distractor lines). See [PLAN.md §6](../PLAN.md#6-team--timeline).

## Hand-offs

| You need | From | By |
|---|---|---|
| Agreed contracts | Everyone | 0:20 |
| Content sheet (first 6 statements) | Aamir | 0:50 |
| Full content sheet (24 statements) | Aamir | 1:50 |

| You give | To | By |
|---|---|---|
| Contract types committed | Everyone | 0:20 |
| `npm run dev` working with no Lovable code | Everyone | 0:50 |
| `statements.json`, `fallacies.ts`, `characters.ts` | Amin and Ebrahim | 1:00, with updates until 1:50 |

## Done when
- No Lovable gateway code, Lovable files or `LOVABLE_API_KEY` remain. (Replacing the Vite config package is allowed to slip.)
- `npm install && npm run dev` works on a clean machine with only `.env.local`.
- All the content files are filled from Aamir's sheet, and the statement test passes.
