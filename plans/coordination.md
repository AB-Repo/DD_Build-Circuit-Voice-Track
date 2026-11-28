# Team and agent coordination plan

> Companion to [`PLAN.md`](../PLAN.md) and the four individual plans in this
> folder. This document coordinates the work; it does not replace anyone's task
> list. Every teammate and coding agent must read `AGENTS.md`, `PLAN.md`, this
> file, and their owner's plan before editing code.

## 1. Mission and coordination rule

The team is removing Lovable while preserving TeachBack's current behavior,
routes, visuals, demo mode, service boundaries and report shape. Live voice and
scoring move to ElevenLabs. This phase does not add product features.

The coordination rule is simple:

> One owner per file, one frozen contract between workstreams, and one
> integration owner merging in a known order.

Shayan is the integration owner. Amin owns live voice, Ebrahim owns scoring,
Aamir owns validation and planning, and Shayan owns platform cleanup.

## 2. Start gate: nobody codes before these are true

Shayan announces each item in the team channel:

- [ ] The GitHub repository is disconnected from Lovable project sync.
- [ ] `origin/main` is identified as the shared baseline commit.
- [ ] The baseline app and tests have been run, or failures are recorded.
- [ ] Each teammate has a branch created from the same baseline.
- [ ] ElevenLabs access is available without putting a key in Git or chat.
- [ ] File ownership and the frozen contracts below are acknowledged.

If Lovable is still connected, do not push migration work. Local investigation
is fine, but wait for Shayan's disconnect confirmation before publishing.

## 3. Required reading for every coding agent

Give each agent these files as context, in this order:

1. `AGENTS.md` — repository-wide safety and architectural invariants.
2. `PLAN.md` — product goal, target architecture and definition of done.
3. `plans/coordination.md` — ownership, dependencies and integration process.
4. The owner's individual plan:
   - Shayan: `plans/shayan.md`
   - Amin: `plans/amin.md`
   - Ebrahim: `plans/ebrahim.md`
   - Aamir: `plans/aamir.md`

Agents must inspect the current branch before acting. Plans describe intent, but
the repository is the source of truth for work already completed. In particular,
preserve an existing ElevenLabs SDK installation rather than reinstalling or
replacing it without checking `package.json` and the lockfile.

## 4. Branches and history policy

Use short-lived branches:

| Owner | Suggested branch | Purpose |
| --- | --- | --- |
| Shayan | `platform/remove-lovable` | Build, config, packages and integration |
| Amin | `voice/elevenlabs-agents` | Live voice and character-agent mapping |
| Ebrahim | `scoring/elevenlabs-analysis` | Post-call analysis and report mapping |
| Aamir | `qa/regression-docs` | Test checklist and backlog documentation |

Rules:

- Never force-push or rewrite `main`.
- Do not rebase commits that have been pushed. Despite older wording in the
  timeline, synchronization is merge-based: `git pull --no-rebase` or merge
  `origin/main` into the feature branch.
- Do not push directly to `main`; open a PR and let Shayan integrate it.
- Keep commits focused and leave the branch runnable.
- Before a PR, fetch the remote and merge the latest `origin/main` into the
  feature branch. Resolve only conflicts inside the owner's files; ask the file
  owner to resolve conflicts elsewhere.
- Never use a conflict resolution that blindly chooses all of "ours" or
  "theirs" across the repository.

## 5. File ownership and collision control

| Area/files | Owner | Other agents may |
| --- | --- | --- |
| `package.json`, lockfile, Vite/server setup, Lovable removal, README, `.env.example` | Shayan | Request a dependency or config change |
| `src/lib/live-relay.server.ts`, `src/hooks/use-live-voice.ts`, voice/microphone tests | Amin | Read and depend on documented exports |
| Assessment server, assessment services/types, assessment test, the single Finish wiring change | Ebrahim | Read the hook contract and `Report` type |
| Test checklist, baseline evidence, backlog and GitHub issues | Aamir | Ask owners for a testable build |
| `docs/agent-config.md` | Amin owns the file; Ebrahim owns its Analysis section | Coordinate before editing; never edit simultaneously |
| `PLAN.md` decisions log | Shayan merges decisions | Propose a dated entry in chat/PR notes |
| `AGENTS.md` | Out of migration scope | Read only |

If a task requires editing someone else's file:

1. Stop before editing it.
2. Send the owner the exact requested change and reason.
3. The owner makes the change, or explicitly hands over that file for one commit.
4. Record the handoff in the PR description.

## 6. Frozen cross-team contracts

These contracts are frozen for the migration. Changing one requires Amin,
Ebrahim and Shayan to agree before code is merged.

### Live voice hook

`useLiveVoice` keeps its existing name and behavior. It returns:

- `status`, `error`, `hasConnected`, `finalized`
- `muted`, `setMuted`
- `playbackBlocked`, `resumePlayback`
- `microphoneLabel`, `inputLevel`, `inputDetected`
- `start`, `stop`, `audioRef`
- new optional/current `conversationId`

It continues to emit the events consumed by the teach route:

- `app.connected`
- `session.input_transcript.delta`
- `session.output_transcript.delta`

### Assessment service

The only service signature extension is:

```ts
assess(
  topicId: string,
  attempt: number,
  transcript: Turn[],
  conversationId?: string,
): Promise<Report>
```

The `conversationId` remains optional so typed and demo sessions keep working.
The existing `Report` type and all report-page props remain unchanged.

### Character and secret selection

- `src/data/characters.ts` remains the source of character identity.
- The server maps a character ID to an ElevenLabs agent ID.
- The browser cannot provide a voice, prompt, API key or arbitrary agent ID.
- Secrets are read only by server code.
- Committed environment documentation contains names and blank placeholders,
  never values.

Expected environment names:

```text
ELEVENLABS_API_KEY
ELEVENLABS_AGENT_PIP
ELEVENLABS_AGENT_BRAM
ELEVENLABS_AGENT_SYLVA
ELEVENLABS_AGENT_ORION
```

### Fallback behavior

- With no key or no `conversationId`, demo and typed flows still complete.
- Assessment failures return the existing sample-report fallback plus a note.
- The scripted Newton demo remains 48% on attempt 1 and 91% on attempt 2.
- No migration PR may make an API key mandatory just to load or navigate the app.

## 7. Dependency graph and handoffs

```text
Shayan: disconnect Lovable + baseline
        |
        +--> platform cleanup and env contract
        |          |
        |          +--> package dependencies for Amin/Ebrahim
        |
Aamir: baseline + voices --------------------+
        |                                     |
        v                                     v
Amin: create four agents + agent IDs --> live voice + conversationId
        |                                     |
        +---- agent analysis config ----------+--> Ebrahim: report mapping
                                                      |
                                                      v
Shayan: integrate platform -> voice -> scoring -> QA fixes
                                                      |
                                                      v
Aamir: final regression + freeze approval
```

Mandatory handoffs:

| Producer | Deliverable | Consumer | Acceptance signal |
| --- | --- | --- | --- |
| Shayan | Lovable disconnected and baseline commit | Everyone | Commit hash posted |
| Aamir | Four selected voices | Amin | Voice names/IDs recorded securely |
| Ebrahim | Analysis field names/types | Amin | Fields approved before agent creation is finalized |
| Amin | Four agent IDs and env names | Shayan, Ebrahim | `.env.example` names and secure local values confirmed |
| Shayan | Required SDK dependencies | Amin, Ebrahim | Install/lockfile commit merged |
| Amin | Stable `conversationId` hook output | Ebrahim | Contract test or example event supplied |
| Ebrahim | Gateway imports no longer needed | Shayan | Exact removable packages listed |
| All coding owners | Testable PR | Aamir | Preview/branch and setup notes supplied |
| Aamir | Issue list and freeze decision | Shayan | Blockers labelled by owner and severity |

## 8. Execution phases and merge order

### Phase A — baseline and external configuration

- Shayan disconnects Lovable and records the baseline.
- Aamir runs and documents the current user journey.
- Amin and Aamir select voices.
- Amin and Ebrahim agree on post-call analysis fields before the four agents are
  considered final.
- No code integration happens until the start gate is satisfied.

### Phase B — platform foundation

Shayan removes non-AI Lovable coupling, documents environment variables and
prepares dependencies. Demo mode must still load and run. This PR merges first.

After it merges, Amin and Ebrahim merge `origin/main` into their branches. They
do not rebase their published work.

### Phase C — live voice

Amin lands the voice adapter and character-agent selection. The PR must prove:

- each character maps to the correct server-selected agent;
- browser voice/agent overrides are ignored;
- transcript events, mic level, mute and cleanup still work;
- `conversationId` is exposed for Ebrahim;
- no key is required for demo mode.

Voice merges second, after Shayan and Ebrahim review the frozen contract.

### Phase D — scoring

Ebrahim lands post-call analysis, the optional service argument and the single
teach-route wiring change. The PR must prove:

- valid analysis maps to the unchanged `Report` shape;
- scores are clamped and concepts receive stable positions/edges;
- missing, delayed or malformed analysis falls back safely;
- typed/demo sessions do not attempt real post-call scoring.

Scoring merges third.

### Phase E — regression and freeze

Aamir runs the full checklist after all three coding PRs are merged. Owners fix
only assigned regressions. Shayan freezes feature work when Aamir approves or
when every remaining blocker has an owner and an explicit decision.

## 9. Agent work protocol

Every coding-agent session follows this loop:

1. **Inspect:** read required plans, `git status`, relevant files and tests.
2. **Restate scope:** name the exact owned files that may change.
3. **Confirm dependencies:** check whether required handoffs have landed.
4. **Implement narrowly:** preserve names, types and fallback behavior.
5. **Test proportionally:** focused tests first, then lint/build/full tests when
   the branch is ready.
6. **Review the diff:** reject secrets, generated output, unrelated formatting
   and edits outside ownership.
7. **Handoff:** report changes, commands run, failures, assumptions and the
   commit hash.

Suggested prompt for each teammate's agent:

```text
Read AGENTS.md, PLAN.md, plans/coordination.md, and plans/<owner>.md completely.
Work only on the files assigned to <owner>. Inspect current Git state before
editing because other work may already have landed. Preserve the frozen
contracts and demo fallback. Do not edit AGENTS.md, do not expose secrets, do
not rebase or force-push, and stop if the task requires another owner's file.
Implement the next unchecked task, run the relevant checks, review the diff,
and give me a handoff containing changed files, test results, risks, and commit.
```

## 10. Communication format

Use one compact update format in the shared team channel:

```text
Owner: <name>
Branch/commit: <branch> @ <short hash>
Status: not started | active | ready for review | blocked | merged
Changed: <files or external configuration>
Checks: <commands and results>
Needs: <person + exact handoff + deadline>
Risk/blocker: <one sentence or none>
```

Post an update at start, at each checkpoint, when a dependency is ready, when
blocked, and when a PR is ready. Do not use chat messages as the only record of
an architectural decision; Shayan adds accepted decisions to `PLAN.md`.

## 11. PR readiness checklist

Every coding PR includes:

- [ ] Only owner-approved files changed.
- [ ] No `.env`, API key, agent secret, generated output or `node_modules`.
- [ ] No route, export or public type changed beyond the frozen contracts.
- [ ] Demo mode works without credentials.
- [ ] New behavior has tests or a documented manual check.
- [ ] `npm test`, `npm run lint` and `npm run build` results are recorded.
- [ ] The branch includes the latest `origin/main` through a merge.
- [ ] PR description lists handoffs supplied and remaining limitations.

Shayan's integration check after each merge:

```sh
npm install
npm test
npm run lint
npm run build
```

Do not run a paid voice/scoring smoke test unless the team has approved using
credits. When approved, test one short call first, then all four characters only
at the voice checkpoint.

## 12. Conflict and blocker policy

- A code conflict in an owned file is resolved by that file's owner.
- A frozen-contract conflict is resolved jointly by Shayan, Amin and Ebrahim.
- A product behavior disagreement is checked against Aamir's baseline evidence.
- An ElevenLabs capability uncertainty gets a timeboxed spike and a Decisions
  log entry; agents must not invent unsupported SDK behavior.
- If platform cleanup blocks voice/scoring for more than 30 minutes, preserve the
  working build configuration temporarily and document the exception.
- If a PR breaks demo mode, it does not merge.
- If a secret appears in a commit or log, stop integration, revoke/rotate it and
  remove it safely without force-pushing shared history.

## 13. Final release gate

Shayan merges to `main` only when:

- [ ] Aamir's baseline and final regression agree on every existing route.
- [ ] All four characters complete a voice call with the correct identity.
- [ ] Attempt 1 and attempt 2 greetings differ correctly.
- [ ] A completed voice conversation produces a real mapped report.
- [ ] Typed, demo and error paths produce the documented fallback.
- [ ] The full Newton 48% → review → 91% → progress journey still works.
- [ ] No Lovable runtime code, secret or visible branding remains, subject only
  to an explicitly recorded temporary Vite-config exception.
- [ ] Tests, lint and build pass on the integrated branch.
- [ ] `.env.example`, README and `docs/agent-config.md` are sufficient for a new
  teammate to run the project without receiving a secret through Git.

After the merge, tag the tested commit in the team channel and begin Later work
only as a new plan and branch set.
