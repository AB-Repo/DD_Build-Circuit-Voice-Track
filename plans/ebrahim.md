# Ebrahim: Scoring (Lovable LLM → ElevenLabs post-call analysis)

> Part of [PLAN.md](../PLAN.md). Read the Goal and §2–§3 first.
> You use an AI coding agent.

## Your role
Replace the Lovable-gateway scoring with **ElevenLabs post-call analysis**, so **Finish** after a voice call still produces the same `Report`. The report page, review page and progress page must not need any changes.

## Files you own
Your AI agent should only edit these:

- `src/lib/assess.functions.ts`: rewrite the insides
- `src/services/live-assessment.ts`, `src/services/types.ts` (only the optional `conversationId` argument), `src/services/index.ts`
- `src/routes/teach.$topic.tsx`: **one change only**, passing `voice.conversationId` into `assessment.assess()`
- `src/test/assessment.test.ts` (new)
- the "Analysis" section of `docs/agent-config.md` (Amin owns the rest)

Don't touch `AGENTS.md`, `src/data/demo.ts` (the `Report` type stays as it is) or anyone else's files.

## Tasks

### 0:00–0:20
- [ ] Read `assess.functions.ts`, the `Report` type in `src/data/demo.ts`, and how `report.$topic.tsx` renders it.

### 0:20–0:50: Configure the analysis on the agents (with Amin)
- [ ] **Spike first:** check which field types ElevenLabs data collection currently supports.
  - The `Report` type needs lists (`explained`, `missing`, `misconceptions`, `struggles`, `recommendations`, `concepts`).
  - If only single values are supported, use one **string field holding JSON** for the lists.
  - Record what you chose in the [PLAN.md Decisions log](../PLAN.md#8-decisions-log).
- [ ] Add the data-collection fields to all 4 agents:
  - `overall`, `accuracy`, `clarity`, `depth`, `examples` (numbers 0–100)
  - the list fields above
- [ ] Port the scoring instructions from the current `assess.functions.ts` system prompt into the field descriptions:
  - judge only the teacher's lines
  - quotes in `struggles` must be verbatim
  - exactly 6 concepts, with the most fundamental first
  - "illustrative estimate, not a grade"

### 0:50–1:50: Rewrite the insides
- [ ] **`assess.functions.ts`**
  - Keep the server function and its return shape `{ report: Report | null; error?: string }`.
  - Input: `topic`, `attempt`, `transcript` and an optional `conversationId`.
  - With `conversationId`: poll the ElevenLabs conversation endpoint until the analysis is ready (timeout about 30 s). Then map the fields to `Report`, keeping the existing clamping and the `POS` / edges layout for the concept map.
  - Without `conversationId`, on timeout, or on error: return `{ report: null, error: "..." }`, exactly like today, so the sample-report fallback and its note still show.
  - Remove `LOVABLE_API_KEY`, the gateway URL and the `ai` / `@ai-sdk/openai` imports. Tell Shayan when they're gone.
- [ ] **Services:** `assess(topicId, attempt, transcript, conversationId?)`. Add the optional argument to `types.ts`, `live-assessment.ts` and the mock. The mock ignores it.
- [ ] **`assessment.test.ts`:**
  - analysis → `Report` mapping
  - clamping
  - concept layout
  - the fallback when there's no `conversationId`
  - the fallback on a malformed response

### 1:50–2:30: Wire it in
- [ ] In `teach.$topic.tsx`, pass `voice.conversationId` into `assessment.assess(...)` inside `end()`. **Change nothing else on the page.**
- [ ] Test it: a voice call, then **Finish**, gives a real report. Typed or demo sessions still give the sample report and its note.
- [ ] Fix the scoring bugs Aamir files.
- [ ] Write the "Analysis" section of `docs/agent-config.md`.

### 2:30–3:00
- [ ] Bug fixes only.

## Hand-offs

| You need | From | By |
|---|---|---|
| Agents created, and IDs | Amin | 0:50 |
| `conversationId` from `use-live-voice.ts` | Amin | 1:50 |

| You give | To | By |
|---|---|---|
| Analysis field list | Amin | 0:50 |
| "Gateway imports removed" | Shayan | 1:50 |

## Done when
- **Finish** after a voice call shows a report built from ElevenLabs analysis, in the same `Report` shape.
- Typed or demo sessions and errors fall back to the sample report with a note, as today.
- The Newton demo still shows 48% then 91% in demo mode.
- No Lovable code or key remains in the scoring path, and the mapping tests pass.
