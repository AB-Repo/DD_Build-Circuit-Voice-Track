import { ElevenLabsClient } from "@elevenlabs/elevenlabs-js";

let client: ElevenLabsClient | undefined;

/** Server-only ElevenLabs client. Never import this module into browser code. */
export function getElevenLabsClient(): ElevenLabsClient {
  const apiKey = process.env["ELEVENLABS_API_KEY"];
  if (!apiKey) throw new Error("ELEVENLABS_API_KEY is not configured");

  client ??= new ElevenLabsClient({ apiKey });
  return client;
}
