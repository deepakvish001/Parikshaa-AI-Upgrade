import type { LearnerPreferences } from "@parikshaa/core/browser";

/** What the editor's settings offer (editor-tools.tsx) and Preferences too: apart, so Preferences does not load the editor's tools. */
export const FONT_SIZES = [12, 13, 14, 15, 16, 18, 20] as const;
export const TAB_SIZES = [2, 4, 8] as const;

export interface EditorSettings {
  readonly fontSize: number;
  /** Unset: the language's own. */
  readonly tabSize?: number;
  /** Unset: Learn's own code font. */
  readonly font?: "system";
  /** Unset: the page's theme. */
  readonly colours?: "dark";
}

/** What is kept on the device, read: anything not known is left at its default. */
export function readEditorSettings(kept: unknown): EditorSettings {
  const raw = (typeof kept === "object" && kept !== null ? kept : {}) as Readonly<Record<string, unknown>>;
  return {
    fontSize: (FONT_SIZES as readonly unknown[]).includes(raw["fontSize"]) ? (raw["fontSize"] as number) : 14,
    ...((TAB_SIZES as readonly unknown[]).includes(raw["tabSize"]) ? { tabSize: raw["tabSize"] as number } : {}),
    ...(raw["font"] === "system" ? { font: "system" as const } : {}),
    ...(raw["colours"] === "dark" ? { colours: "dark" as const } : {}),
  };
}

/** The account's choices as the device keeps them. */
export const editorSettings = (p: LearnerPreferences["editor"]): EditorSettings => readEditorSettings(p);
