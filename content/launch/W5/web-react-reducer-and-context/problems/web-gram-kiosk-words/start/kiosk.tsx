import type { ReactNode } from "react";
import { words } from "./words";
import type { Lang, Look, WordKey } from "./words";

/** What every part of the page can ask for. Add to it what you need. */
export interface KioskValue {
  lang: Lang;
  look: Look;
  say: (key: WordKey, n?: number) => string;
}

/** The whole page stands in this. */
export function Kiosk({ children }: { children: ReactNode }) {
  return <div className="kiosk" lang="en" data-look="day">{children}</div>;
}

/** A part of the page in the other language. */
export function OtherLanguage({ children }: { children: ReactNode }) {
  return <div className="other">{children}</div>;
}

export function useKiosk(): KioskValue {
  // Always English, always day, and the {n} stays as it is.
  return {
    lang: "en",
    look: "day",
    say: (key) => {
      const word = words.en[key];
      return typeof word === "string" ? word : word.other;
    },
  };
}
