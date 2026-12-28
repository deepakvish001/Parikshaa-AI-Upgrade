import { useContext, type ReactNode } from "react";
import { ReadingContext } from "./reading";

interface Props {
  kind: "body" | "caption" | "quote";
  children: ReactNode;
}

export default function PrintText({ kind, children }: Props) {
  const { size, openLines } = useContext(ReadingContext).settings;

  return <p className={`print ${kind} size-${kind === "body" ? size : "normal"}${openLines ? " open-lines" : ""}`}>{children}</p>;
}
