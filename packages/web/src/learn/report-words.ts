import type { ReportStatus, ReportTopic } from "@parikshaa/core/browser";

/** The words a report's topic and standing go by, on the form and under My reports (TP5, lane E). */
export const TOPIC: Record<ReportTopic, string> = { content: "The text or an example", tests: "A test case", code: "Running or submitting code", display: "How the page looks", account: "My account or progress", other: "Something else" };
/** What a problem, a lesson and anything else may be wrong with, the most common first. */
export const TOPICS_OF = {
  problem: ["content", "tests", "code", "display", "other"],
  lesson: ["content", "code", "display", "other"],
  other: ["account", "code", "display", "content", "other"],
} as const satisfies Record<string, readonly ReportTopic[]>;
export const STATUS: Record<ReportStatus, string> = { open: "Sent", in_progress: "Being looked at", fixed: "Fixed", closed: "Closed" };
