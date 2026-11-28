import { mockAssessment, mockConversation } from "./mock";
import { liveAssessment } from "./live-assessment";
import type { AssessmentService, ConversationService } from "./types";

/**
 * Swap these for live adapters later:
 * - ConversationService → ElevenLabs Conversational AI (signed URL fetched from your backend; never ship keys to the browser).
 * - AssessmentService → external Python FastAPI (`VITE_ASSESSMENT_API_URL`, e.g. POST /assess).
 */
export const conversation: ConversationService = mockConversation;
export const assessment: AssessmentService = liveAssessment;
export { mockAssessment };
export const isSimulated = conversation.mode === "simulated" || assessment.mode === "simulated";
export type { AssessmentService, ConversationService };
