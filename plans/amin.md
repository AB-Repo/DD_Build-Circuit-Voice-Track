# Amin: Voice & evaluation (ElevenLabs)

> Part of the [Fallacy Spotter build plan](../PLAN.md). Read §1–§5 there first: the goal, the shared contracts and how a round works.
> You use an AI coding agent.

## Your role
Replace the Lovable AI gateway with ElevenLabs:
- the live voice conversation with the character
- the scoring of each answer

**Keep the existing file names and the shapes the pages already use, and rewrite only the insides.**

## Files you own
Your AI agent should only edit these:

- `src/lib/live-relay.server.ts`
- `src/hooks/use-live-voice.ts`
- `src/lib/assess.functions.ts`
- `src/services/*`
- `src/test/character-voices.test.ts`, `src/test/microphone.test.ts`
- `docs/agent-config.md` (new)

Don't touch `AGENTS.md`, the shared UI components or other people's files.

## Tasks

### 0:00–0:20
- [ ] Share the ElevenLabs keys and check that the team has access.
- [ ] Agree the [§4 contracts](../PLAN.md#4-shared-contracts-agree-in-the-first-20-minutes).

### 0:20–0:50: Set up the agents in the ElevenLabs dashboard (with Aamir)
Aamir picks the voices and writes the wording. You do the technical settings.

- [ ] Create **one agent per character** (Pip, Bram, Sylva, Orion), so each voice is fixed on the server.
- [ ] Set up dynamic variables: `statement`, `correct_fallacy`, `flaw`, `age_band`, `persona`.
- [ ] Set the first message to `{{statement}}`, followed by "Which fallacy do you spot, and why?"
- [ ] Turn on the built-in end-call tool. Set a **max call duration** of about 90 s to protect credits.
- [ ] **Do not** allow the browser to override the voice or prompt.
- [ ] Put the agent IDs in `.env.local`, and tell Shayan the env variable names for `.env.example`:
  - `ELEVENLABS_API_KEY`
  - `ELEVENLABS_AGENT_PIP`, `ELEVENLABS_AGENT_BRAM`, `ELEVENLABS_AGENT_SYLVA`, `ELEVENLABS_AGENT_ORION`

### 0:50–1:50: Live voice
- [ ] **`live-relay.server.ts`: keep the file and the idea, replace the insides.**
  - Pick the character from the request, as `getLiveConfig` does today, and **ignore any voice the browser sends**.
  - Look up the statement by `statementId` in `statements.json` and build the dynamic variables.
  - Call ElevenLabs with `ELEVENLABS_API_KEY` for a signed URL or conversation token.
  - Expose all this as a TanStack server function. Return only the token and the variables.
  - Delete all the Lovable gateway and WebSocket relay code.
- [ ] **`use-live-voice.ts`: keep the hook's name, return shape and `microphoneErrorMessage`.**
  - Keep returning `status`, `muted`, `setMuted`, `inputLevel`, `error`, `start`, `stop` and `audioRef`. Add `conversationId`.
  - Replace the WebRTC and WebSocket code with `@elevenlabs/react` `useConversation`.
  - Translate ElevenLabs messages into the events the teach page already listens for:
    - `app.connected`
    - `session.input_transcript.delta`
    - `session.output_transcript.delta`

    That way Ebrahim's teach page barely changes.
- [ ] **1:00:** paste Aamir's prompt (persona plus rubric) into all 4 agents.
- [ ] Update `character-voices.test.ts`: each character maps to its own agent, and a browser-supplied voice is ignored.
- [ ] Keep `microphone.test.ts` passing.
- [ ] **1:50 checkpoint:** one full round works by voice.

### 1:50–2:30: Scoring
- [ ] Configure post-call analysis on each agent with these data-collection fields:
  - `named_fallacy` (string)
  - `accuracy_pass` (boolean)
  - `clarity_pass` (boolean)
- [ ] **`assess.functions.ts`: keep the file, replace the insides.** Poll ElevenLabs for the conversation's analysis (timeout about 20 s), and return a `RoundResult`.
- [ ] In `src/services`, add `assessRound` to the live and mock assessment services.
  - If analysis is slow or fails, fall back to Ebrahim's `keywordAssess()` from `src/lib/session.ts`.
  - Keep `assess()` returning a `Report`. It uses Ebrahim's `roundsToReport()`.
- [ ] Write the final prompt, agent settings and analysis fields in `docs/agent-config.md`, so anyone can rebuild the agents.

### 2:30–3:00
- [ ] Bug fixes only.

## Hand-offs

| You need | From | By |
|---|---|---|
| Voices chosen | Aamir | 0:50 |
| Agent prompt (persona, rubric, feedback wording) | Aamir | 1:00 |
| `statements.json` and `characters.ts` with real content | Shayan | 1:00 |
| `keywordAssess()` and `roundsToReport()` | Ebrahim | 1:30 |

| You give | To | By |
|---|---|---|
| Env variable names | Shayan | 0:50 |
| `use-live-voice.ts` with the same shape plus `conversationId` | Ebrahim | 1:50 |
| `assessment.assessRound()` | Ebrahim | 2:30 |

## Done when
- A voice round works: the character reads the statement, listens, gives pass or fail feedback, and ends the call.
- Scoring comes from post-call analysis, with the keyword fallback working.
- The browser never receives the API key or chooses a voice, and `character-voices.test.ts` proves it.
