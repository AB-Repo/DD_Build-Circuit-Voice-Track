<!-- LOVABLE:BEGIN -->
> [!IMPORTANT]
> This project is connected to [Lovable](https://lovable.dev). Avoid rewriting
> published git history — force pushing, or rebasing/amending/squashing commits
> that are already pushed — as it rewrites history on Lovable's side and the
> user will likely lose their project history.
>
> Commits you push to the connected branch sync back to Lovable and show up in
> the editor, so keep the branch in a working state.

## What Lovable manages

Rules outside this block are the project's own. Change the pieces below in
Lovable, not by hand. With the [Lovable MCP](https://mcp.lovable.dev)
connected, `send_message` asks Lovable to do it; otherwise ask the user to
use the editor.

- **Database.** Do not add or edit `supabase/migrations/` or `drizzle/`.
  Ask Lovable to change the schema.
- **Generated files.** Do not edit a file whose header says it is automatically
  generated.
- **AI gateway.** Keep model calls on Lovable's gateway, and keep
  `LOVABLE_API_KEY` out of browser code.
- **Connectors.** Lovable provides native connectors. `list_connectors` shows
  which are enabled; `add_connector` only returns the dashboard link. When a
  connector is enabled, calls go through the connector gateway and need
  `LOVABLE_API_KEY`. When Lovable does not provide one, users can bring their
  own key and store it in Secrets.
- **Secrets.** Lovable manages them. Do not put secret values in the repo.
<!-- LOVABLE:END -->

- UI never calls AI directly: pages use `src/services` interfaces (ConversationService, AssessmentService); mock implementations live there so ElevenLabs/FastAPI adapters can be swapped in without touching pages.
- Learning-session state lives in `src/lib/session-context.tsx` (localStorage), pure helpers in `src/lib/session.ts` — keeps progression logic testable.
- Live voice with Pip: browser hook `src/hooks/use-live-voice.ts` ↔ `/api/live` relay (`src/lib/live-relay.server.ts`, dispatched in `src/server.ts`, dev via `live-vite-plugin.ts`); Pip's persona is built server-side from topic/attempt query params — keeps the AI key and prompt on the server.
- Companion roster lives in `src/data/characters.ts` (topic → character); the teach page passes `character` to `/api/live` and the relay builds that character's persona server-side — one registry drives sprites, greetings and voice personas.
- Character voice IDs live in the companion registry and are selected by the server relay at session startup; never accept browser-supplied voice overrides — keeps character identity consistent for each call.
- Overworld availability is owned by the pure `stageStates` helper in `src/lib/session.ts`: all stages are accessible, while PASS_SCORE only marks completion — tested in src/test/session.test.ts.
- `/` is a title/intro screen leading to the full-screen overworld map at `/map` (`src/components/tb/QuestBoard.tsx`); `/topics` permanently redirects to `/map`. Stage pins are % coordinates over `src/assets/overworld-map.webp` — move them if the map art changes.
- EncounterScene is presentation-only; teaching dialogue, voice and assessment remain owned by the teach route so scenery changes cannot alter session logic.
- Training stages and checkpoints live in src/data/training.ts; src/lib/training.ts owns pure validation while the learn route holds temporary, topic-keyed progress to keep training separate from scored teaching attempts.
- TrainingAnimation owns presentation-only SVG demonstrations selected by each training step; CSS controls looping and reduced motion so animation cannot change checkpoint progression.
- Shell's fullScreen mode is opt-in for training; viewport sizing and overlay field notes keep lesson controls on screen without changing other pages.
- Overworld walking uses the pure `nextStop` helper in src/lib/session.ts; the adventurer can never step onto a locked stage.
- The /map camera pans the oversized map to keep the adventurer centred, clamped to map edges, so no stage is ever off-screen on narrow or wide screens.
