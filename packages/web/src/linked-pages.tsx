import { lazy } from "./lazy-chunk.ts";
import type { SafeBrowserParts } from "./safe-browser/SafeBrowser.tsx";

/**
 * Pages of their own that a code or a program opens, never a link on the site: which one it is, is found here and not
 * in the site's first download, which only knows that it is one of them (main.tsx).
 */

// A proctored contest's phone camera (docs/learn/CONTEST.md §3.2 E1): /eye/<code>, opened on a phone from the
// laptop's QR, or /eye to type the code.
const EyeApp = lazy(() => import("./contest/EyeApp.tsx"));
// A live interview's second camera (row 106): from the QR on the candidate's computer.
const InterviewPhone = lazy(() => import("./live-video/InterviewPhone.tsx"));
// Where Safe Exam Browser starts, for a test that opens only there (row 108), and /seb/quit, which closes it.
const SafeBrowser = lazy(() => import("./safe-browser/SafeBrowser.tsx"));

export default function LinkedPage(parts: SafeBrowserParts) {
  const { pathname } = window.location;
  return pathname.startsWith("/eye") ? <EyeApp /> : pathname.startsWith("/seb") ? <SafeBrowser {...parts} /> : <InterviewPhone />;
}
