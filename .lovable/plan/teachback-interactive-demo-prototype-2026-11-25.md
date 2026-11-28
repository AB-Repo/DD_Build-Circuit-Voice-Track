# TeachBack — interactive demo prototype

A fully navigable, voice-first Feynman-technique learning app built entirely with simulated data (no login, no backend, no paid AI). Newton's Third Law is the scripted demo scenario: 48% first attempt, targeted review, 91% second attempt.

## Visual direction
- Warm off-white paper background, deep teal primary, emerald accents, soft shadows, generous rounding.
- Typography: Fraunces (headlines, warm and editorial) + Plus Jakarta Sans (body).
- Original AI student character "Pip": a rounded SVG creature with animated eyes/mouth and six expressions (curious, listening, thinking, confused, understanding, excited).
- Subtle motion: page fade/slide transitions, breathing character, live waveform bars. No heavy gradients, minimal cards.

## Pages
1. **Home (/)** — logo, "The best way to learn is to teach.", Feynman explanation, "Start teaching", animated four-stage cycle diagram, previously studied topics with progress, recommendations, "Run demo" entry.
2. **Choose a topic (/topics)** — six science topics with difficulty, time, description; custom-topic input (uses a generic lesson template).
3. **Learn (/learn/$topic)** — explanation, objectives, interactive diagram (force-pair diagram for Newton: tap to swap which object pushes), real-world examples, terminology, misconceptions, "I'm ready to teach".
4. **Teach (/teach/$topic)** — immersive classroom: large Pip, topic heading, mic button, animated waveform, listening/thinking/speaking states, live transcript, timer, pause/end, Feynman stage indicator. In demo mode, clicking the mic plays the next scripted user line and Pip responds with typed-out follow-ups. A text box allows typing your own answer (Pip replies from a scripted bank of curious follow-ups).
5. **Report (/report/$topic)** — overall score ring, four categories, explained / missing / misconceptions, struggle moments quoted from the transcript, recommendations, concept mastery map (SVG nodes colored understood / partial / not yet). Clear "illustrative estimate, not a grade" note.
6. **Review (/review/$topic)** — per gap: what you struggled with, why it matters, simple explanation, visual/real-world example, teaching challenge; "Teach again".
7. **Reteach (/teach/$topic?attempt=2)** — Pip opens by recalling the earlier confusion and focuses on the gaps.
8. **Progress (/progress/$topic)** — 48% vs 91%, category improvements, resolved misconceptions, remaining gaps, side-by-side explanations, progression chart, next-session suggestions, closing line "You didn't just memorise it. You learned how to teach it."

A persistent "Demo mode — simulated AI" badge marks all simulated behaviour.

## Technical details
- Session state in a React context persisted to localStorage (topic, attempts, transcripts, reports).
- `src/data/` structured mock data (topics, lessons, scripts, reports).
- `src/services/` interfaces: `ConversationService` (mock implementation now; ElevenLabs conversational adapter stub later), `AssessmentService` (mock now; FastAPI client stub reading a configurable base URL). UI depends only on interfaces.
- Components: `StudentCharacter`, `Waveform`, `StageIndicator`, `ScoreRing`, `MasteryMap`, `ProgressChart` (recharts), `TranscriptPanel`.
- No API keys in frontend; no Lovable Cloud or AI gateway.
- Per-route head metadata; small tests for session progression and demo scores (48 → 91).
