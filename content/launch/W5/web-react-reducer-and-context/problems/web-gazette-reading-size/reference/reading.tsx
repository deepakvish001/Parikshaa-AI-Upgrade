import { createContext, useState, type ReactNode } from "react";
import { startSettings, type Settings } from "./settings";

interface Reading {
  settings: Settings;
  change: (part: Partial<Settings>) => void;
}

export const ReadingContext = createContext<Reading>({ settings: startSettings, change: () => {} });

export default function Reading({ children }: { children: ReactNode }) {
  const [settings, setSettings] = useState(startSettings);
  const change = (part: Partial<Settings>) => setSettings((now) => ({ ...now, ...part }));

  return <ReadingContext value={{ settings, change }}>{children}</ReadingContext>;
}
