import { createContext, useContext, useState } from "react";
import type { ReactNode } from "react";
import { tags, words } from "./words";
import type { Lang, Look, WordKey } from "./words";

interface Settings {
  lang: Lang;
  look: Look;
  setLang: (lang: Lang) => void;
  setLook: (look: Look) => void;
}

/** What every part of the page can ask for. */
export interface KioskValue extends Settings {
  say: (key: WordKey, n?: number) => string;
}

const SettingsContext = createContext<Settings | null>(null);

function useSettings(): Settings {
  const settings = useContext(SettingsContext);
  if (!settings) throw new Error("This part must stand inside <Kiosk>.");
  return settings;
}

/** The whole page stands in this. */
export function Kiosk({ children }: { children: ReactNode }) {
  const [lang, setLang] = useState<Lang>("en");
  const [look, setLook] = useState<Look>("day");
  return (
    <SettingsContext value={{ lang, look, setLang, setLook }}>
      <div className="kiosk" lang={tags[lang]} data-look={look}>{children}</div>
    </SettingsContext>
  );
}

/** A part of the page in the other language. All else is as around it. */
export function OtherLanguage({ children }: { children: ReactNode }) {
  const around = useSettings();
  const lang: Lang = around.lang === "en" ? "hi" : "en";
  return (
    <SettingsContext value={{ ...around, lang }}>
      <div className="other" lang={tags[lang]}>{children}</div>
    </SettingsContext>
  );
}

export function useKiosk(): KioskValue {
  const settings = useSettings();
  return { ...settings, say: (key, n) => sayIn(settings.lang, key, n) };
}

function sayIn(lang: Lang, key: WordKey, n?: number): string {
  const word = words[lang][key] ?? words.en[key];
  const text = typeof word === "string" ? word : n !== undefined && n > 1 ? word.other : word.one;
  return n === undefined ? text : text.replaceAll("{n}", String(n));
}
