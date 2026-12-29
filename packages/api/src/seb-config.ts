import { createHash, timingSafeEqual } from "node:crypto";

/**
 * Safe Exam Browser's configuration file and its Configuration Key (row 108;
 * safeexambrowser.org, "Developer Information": Config Key). The file is an
 * Apple property list; the key is a SHA-256 over the same settings written as
 * SEB's own JSON: keys sorted without regard to case, no white space, nothing
 * escaped, `originatorVersion` left out and empty dictionaries too. SEB works
 * it out from the settings it runs with, and proves it by a hash of it with
 * the address of the page.
 *
 * The settings here keep to what those rules leave no doubt about: strings
 * with nothing to escape, whole numbers, true and false, lists and
 * dictionaries that are not empty.
 */

export type SebValue = string | number | boolean | readonly SebValue[] | { readonly [key: string]: SebValue };
export type SebSettings = Readonly<Record<string, SebValue>>;

/** What one candidate's Safe Exam Browser runs with. `origin`: this site, and the only one it opens. */
export function sebSettings(origin: string, startUrl: string): SebSettings {
  const { host } = new URL(origin);
  return {
    originatorVersion: "Parikshaa",
    // To begin an exam, not to change how the program is set up on the computer.
    sebConfigPurpose: 0,
    startURL: startUrl,
    // The page's last button leads here, and the program closes. It may be closed before, too: the test is then opened
    // again from where it was opened first. Nobody is locked in.
    quitURL: `${origin}/seb/quit`,
    quitURLConfirm: false,
    allowQuit: true,
    allowPreferencesWindow: false,
    // It proves its settings with each request, by header where the system lets it.
    sendBrowserExamKey: true,
    // No other program, no other machine, no picture of the screen.
    allowSwitchToApplications: false,
    allowVirtualMachine: false,
    allowScreenSharing: false,
    allowDisplayMirroring: false,
    allowedDisplaysMaxNumber: 1,
    enablePrintScreen: false,
    // Copying works inside the test and reaches nothing outside it.
    enablePrivateClipboard: true,
    allowDictation: false,
    allowSiri: false,
    allowSpellCheck: false,
    // The test's own camera and microphone checks.
    browserMediaCaptureCamera: true,
    browserMediaCaptureMicrophone: true,
    browserWindowAllowReload: true,
    newBrowserWindowByLinkPolicy: 0,
    examSessionClearCookiesOnStart: true,
    showTaskBar: true,
    showReloadButton: true,
    showTime: true,
    audioControlEnabled: true,
    URLFilterEnable: true,
    URLFilterEnableContentFilter: false,
    URLFilterRules: [{ active: true, regex: false, expression: `${host}/*`, action: 1 }],
  };
}

const isDict = (v: SebValue): v is { readonly [key: string]: SebValue } => typeof v === "object" && !Array.isArray(v);
const sorted = (dict: { readonly [key: string]: SebValue }) =>
  Object.entries(dict).sort(([a], [b]) => {
    const [x, y] = [a.toLowerCase(), b.toLowerCase()];
    return x < y ? -1 : x > y ? 1 : 0;
  });

/** SEB's JSON: not quite JSON, since nothing in a string is escaped. */
export function sebJson(value: SebValue): string {
  if (typeof value === "string") return `"${value}"`;
  if (typeof value !== "object") return String(value);
  if (Array.isArray(value)) return `[${value.map(sebJson).join(",")}]`;
  if (!isDict(value)) return "";
  return `{${sorted(value)
    .filter(([, v]) => !(isDict(v) && Object.keys(v).length === 0))
    .map(([k, v]) => `"${k}":${sebJson(v)}`)
    .join(",")}}`;
}

/** The Configuration Key: 64 hexadecimal digits. */
export function configKey(settings: SebSettings): string {
  const { originatorVersion: _, ...counted } = settings;
  return createHash("sha256").update(sebJson(counted), "utf8").digest("hex");
}

/** What SEB sends of a key with a page or a request at `url`: never the key itself. */
export const keyHash = (url: string, key: string): string =>
  createHash("sha256")
    .update(`${url.split("#", 1)[0]!}${key}`, "utf8")
    .digest("hex");

export function sameHash(given: string, expected: string): boolean {
  const [a, b] = [Buffer.from(given.trim().toLowerCase()), Buffer.from(expected)];
  return a.length === b.length && timingSafeEqual(a, b);
}

const xml = (text: string) => text.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
function plist(value: SebValue, indent: string): string {
  if (typeof value === "string") return `${indent}<string>${xml(value)}</string>`;
  if (typeof value === "boolean") return `${indent}<${value}/>`;
  if (typeof value === "number") return `${indent}<integer>${value}</integer>`;
  const inner = `${indent}  `;
  if (Array.isArray(value)) return `${indent}<array>\n${value.map((v) => plist(v, inner)).join("\n")}\n${indent}</array>`;
  if (!isDict(value)) return "";
  return `${indent}<dict>\n${sorted(value)
    .map(([k, v]) => `${inner}<key>${xml(k)}</key>\n${plist(v, inner)}`)
    .join("\n")}\n${indent}</dict>`;
}

/** The file (.seb), unencrypted: there is nothing secret in it but the candidate's own way in, which is theirs. */
export const sebFile = (settings: SebSettings): string =>
  `<?xml version="1.0" encoding="UTF-8"?>\n<!DOCTYPE plist PUBLIC "-//Apple//DTD PLIST 1.0//EN" "http://www.apple.com/DTDs/PropertyList-1.0.dtd">\n<plist version="1.0">\n${plist(settings, "")}\n</plist>\n`;
