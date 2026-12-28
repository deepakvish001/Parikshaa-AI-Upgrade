import type { ReactNode } from "react";

/** Stands around the whole page, see main.tsx. */
export default function Reading({ children }: { children: ReactNode }) {
  return <>{children}</>;
}
