/**
 * The security headers every response carries, and the content security
 * policy of the two clients' pages (ROADMAP §11). One source for the API,
 * which serves the clients on a single machine, and for the Vercel build
 * (deploy/vercel/build-output.mjs), which serves them from the CDN.
 */

import { DEFAULT_VIDEO_HOSTS } from "@parikshaa/core";

/**
 * The players a lesson's or a problem's video may be framed from in Learn
 * (TP1 L3; learn-config's default `video.hosts`, the privacy-friendly ones).
 * The admin's list can only narrow them here: a host added beyond these two
 * needs this list widened too (web `video-embed.tsx` plays it, the policy
 * would refuse the frame).
 */
export const VIDEO_FRAME_ORIGINS: readonly string[] = DEFAULT_VIDEO_HOSTS.map((host) => `https://${host}`);

/**
 * Every response: nothing sniffed into a script, never framed (a framed exam
 * page is a clickjacking target), and no Referer — an invitation code or a
 * reset link in the address must not follow a click to another site. The
 * camera and the microphone are this origin's alone: proctoring takes photos
 * and listens for voices (row 85), and nothing else on the page may. So are
 * what a proctored contest asks for (docs/learn/CONTEST.md §6.8): sharing the
 * screen, keeping the phone's screen awake, and the keyboard; full screen
 * too, but for a video player Learn frames (its own full-screen button).
 */
export const PERMISSIONS_POLICY = `camera=(self), microphone=(self), geolocation=(), payment=(self), display-capture=(self), fullscreen=(self ${VIDEO_FRAME_ORIGINS.map((o) => `"${o}"`).join(" ")}), screen-wake-lock=(self), keyboard-map=(self)`;

export function baseHeaders(options: { readonly openerPolicy?: boolean; readonly hsts?: boolean } = {}): Record<string, string> {
  return {
    "x-content-type-options": "nosniff",
    "x-frame-options": "DENY",
    "referrer-policy": "no-referrer",
    ...(options.openerPolicy === false ? {} : { "cross-origin-opener-policy": "same-origin" }),
    "permissions-policy": PERMISSIONS_POLICY,
    ...(options.hsts === true ? { "strict-transport-security": "max-age=31536000; includeSubDomains" } : {}),
  };
}

/**
 * Code Studio's preview (docs/learn/WEB-STUDIO.md, "Preview"): the page a learner's own page is written into, in a frame
 * with `sandbox="allow-scripts"`. Its policy gives that page inline scripts, which no page of ours has, and nothing else:
 * no network, no form, no frame, no worker, and by `sandbox` an origin that is nobody's even when it is opened on its own.
 * Only this site may frame it.
 *
 * It is on this site until these name another, both read here, on the API's machine and at the Vercel build:
 * - `STUDIO_PREVIEW_ORIGIN`: the domain that serves the preview; practice pages may then frame it. The web build needs
 *   the same in `VITE_STUDIO_PREVIEW_ORIGIN`.
 * - `STUDIO_SITE_ORIGIN`: on that domain, the site that may frame the preview.
 */
export const PREVIEW_PATH = "/studio-preview.html";
export const isPreviewPage = (path: string): boolean => path.split(/[?#]/, 1)[0] === PREVIEW_PATH;

export type StudioOrigins = Readonly<Record<string, string | undefined>>;
const originIn = (env: StudioOrigins, name: string): string | null => {
  const value = env[name];
  if (value === undefined || value === "") return null;
  const url = URL.canParse(value) ? new URL(value) : null;
  if (url === null || !/^https?:$/.test(url.protocol) || url.origin !== value.replace(/\/$/, "")) throw new Error(`${name} is an origin, such as https://preview.example.in, not ${value}`);
  return url.origin;
};

/** The preview page's headers in place of the site's own: `baseHeaders` still go first. */
export function previewHeaders(env: StudioOrigins = process.env): Record<string, string> {
  const site = originIn(env, "STUDIO_SITE_ORIGIN");
  return {
    // For a browser that does not know `frame-ancestors`; the rest read that, and not this.
    "x-frame-options": "SAMEORIGIN",
    "permissions-policy": "camera=(), microphone=(), geolocation=(), payment=(), display-capture=(), fullscreen=(), screen-wake-lock=(), keyboard-map=()",
    "content-security-policy": [
      "sandbox allow-scripts",
      "default-src 'none'",
      "script-src 'unsafe-inline' blob:",
      "style-src 'unsafe-inline' blob:",
      "img-src data: blob:",
      "font-src data:",
      "connect-src 'none'",
      "form-action 'none'",
      "frame-src 'none'",
      "worker-src 'none'",
      "base-uri 'none'",
      `frame-ancestors 'self'${site === null ? "" : ` ${site}`}`,
    ].join("; "),
  };
}

/**
 * Where a Labs notebook's Python runs (docs/learn/DATA-LABS.md §2), on the preview's origin and framed as it is. Python is
 * WebAssembly in a worker made from a blob, so this page alone may have those two; like the preview, it reaches no
 * network and is an origin of nobody's.
 */
export const NOTEBOOK_PATH = "/notebook-frame.html";
export const isNotebookPage = (path: string): boolean => path.split(/[?#]/, 1)[0] === NOTEBOOK_PATH;
export function notebookHeaders(env: StudioOrigins = process.env): Record<string, string> {
  const headers = previewHeaders(env);
  const ancestors = headers["content-security-policy"]!.split("; ").at(-1)!;
  return {
    ...headers,
    "content-security-policy": [
      "sandbox allow-scripts",
      "default-src 'none'",
      "script-src 'unsafe-inline' 'wasm-unsafe-eval' blob:",
      "worker-src blob:",
      "connect-src 'none'",
      "style-src 'none'",
      "img-src 'none'",
      "form-action 'none'",
      "frame-src 'none'",
      "base-uri 'none'",
      ancestors,
    ].join("; "),
  };
}

/**
 * The browser's Python and its packages (scripts/fetch-python-kit.mjs), under their version: never changed, so kept for good.
 */
export const PYTHON_KIT_PATH = "/python/";
export const FOR_GOOD = "public, max-age=31536000, immutable";

/**
 * The pages a live interview's call is on (row 106): a candidate's own, their phone's, and the console. They alone may
 * reach the video provider, by `LIVEKIT_URL`, read here on the API's machine and at the Vercel build. LiveKit Cloud
 * sends a browser on to a server near it, at another name under its own.
 */
export const isCallPage = (path: string): boolean => /^\/(?:console|my|interview-phone)(?:[/?#]|$)/.test(path);
function callOrigins(env: StudioOrigins): string {
  const value = env["LIVEKIT_URL"] ?? "";
  if (value === "" || !URL.canParse(value)) return "";
  const { host, hostname, protocol } = new URL(value);
  const name = hostname.endsWith(".livekit.cloud") ? "*.livekit.cloud" : host;
  return protocol === "ws:" ? ` ws://${name} http://${name}` : ` wss://${name} https://${name}`;
}

/**
 * A page's content security policy: scripts only from this origin, so an
 * injected <script> or inline handler does not run. The console, and a
 * practice site (where learners buy Plus), may load Razorpay's Checkout. A
 * practice site's pages may also frame a video player (Learn's lessons and
 * problems; `VIDEO_FRAME_ORIGINS`) and Code Studio's preview: `'self'`, where the
 * preview's page alone lets itself be framed, or its own domain.
 */
export function pagePolicy(path: string, env: StudioOrigins = process.env): string {
  const pays = path.startsWith("/console") || path.startsWith("/practice/");
  const razorpay = pays ? " https://*.razorpay.com" : "";
  const learns = path.startsWith("/practice/");
  return [
    "default-src 'self'",
    `script-src 'self'${razorpay}`,
    // React sets style attributes; no stylesheet is fetched from elsewhere.
    "style-src 'self' 'unsafe-inline'",
    `img-src 'self' data: blob:${razorpay}`,
    "font-src 'self' data:",
    `connect-src 'self'${razorpay}${isCallPage(path) ? callOrigins(env) : ""}`,
    `frame-src ${pays ? `https://*.razorpay.com${learns ? ` ${VIDEO_FRAME_ORIGINS.join(" ")} ${originIn(env, "STUDIO_PREVIEW_ORIGIN") ?? "'self'"}` : ""}` : "'none'"}`,
    "media-src 'self' blob:",
    "worker-src 'self' blob:",
    "object-src 'none'",
    "base-uri 'none'",
    "form-action 'self'",
    "frame-ancestors 'none'",
  ].join("; ");
}
