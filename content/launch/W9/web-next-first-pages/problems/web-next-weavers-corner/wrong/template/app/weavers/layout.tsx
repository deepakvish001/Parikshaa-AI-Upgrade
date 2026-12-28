import type { ReactNode } from "react";

// Stands for "no such file": a wrong solution is laid over the right one and cannot take a file away.
export default function NoLayout({ children }: { children: ReactNode }) {
  return children;
}
