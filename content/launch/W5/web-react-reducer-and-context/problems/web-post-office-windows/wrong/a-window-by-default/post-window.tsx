import { createContext, useContext, useState, type ReactNode } from "react";
import type { WindowData } from "./office";

interface Props {
  number: number;
  service: string;
  /** The tokens that wait at the start. */
  queue: string[];
  children: ReactNode;
}

const WindowContext = createContext<WindowData>({ number: 9, service: "Closed", served: null, waiting: [], callNext: () => {} });

export function PostWindow({ number, service, queue, children }: Props) {
  const [tokens, setTokens] = useState<{ served: string | null; waiting: string[] }>({ served: null, waiting: queue });

  function callNext() {
    if (tokens.waiting.length === 0) return;
    const [first, ...others] = tokens.waiting;
    setTokens({ served: first, waiting: others });
  }

  return <WindowContext value={{ number, service, ...tokens, callNext }}>{children}</WindowContext>;
}

export function usePostWindow(): WindowData {
  return useContext(WindowContext);
}
