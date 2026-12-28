import type { ReactNode } from "react";

export interface TabItem {
  /** Its own name in this row of tabs. Another row may use the same key. */
  key: string;
  label: string;
  content: ReactNode;
}

export interface TabsProps {
  /** The name of the row of tabs, for a screen reader. */
  label: string;
  items: readonly TabItem[];
  /** The key of the open tab, when the page decides. */
  value?: string;
  /** The key of the first open tab, when Tabs decides by itself. */
  defaultValue?: string;
  /** Told each time the user asks for another tab. */
  onChange?: (key: string) => void;
}
