import type { ReactNode } from "react";
import type { WindowData } from "./office";

interface Props {
  number: number;
  service: string;
  /** The tokens that wait at the start. */
  queue: string[];
  children: ReactNode;
}

export function PostWindow({ children }: Props) {
  return <>{children}</>;
}

export function usePostWindow(): WindowData {
  // Every part hears of this made-up window, wherever it stands.
  return { number: 9, service: "Closed", served: null, waiting: [], callNext: () => {} };
}
