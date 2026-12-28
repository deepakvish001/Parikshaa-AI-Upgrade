import type { ReactNode } from "react";

interface Props {
  kind: "body" | "caption" | "quote";
  children: ReactNode;
}

export default function PrintText({ kind, children }: Props) {
  return <p className={`print ${kind} size-normal`}>{children}</p>;
}
