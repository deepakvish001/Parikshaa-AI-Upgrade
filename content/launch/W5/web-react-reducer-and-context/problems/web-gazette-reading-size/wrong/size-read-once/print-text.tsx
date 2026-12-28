import { useContext, useState, type ReactNode } from "react";
import { ReadingContext } from "./reading";

interface Props {
  kind: "body" | "caption" | "quote";
  children: ReactNode;
}

export default function PrintText({ kind, children }: Props) {
  const { settings } = useContext(ReadingContext);
  const [size] = useState(settings.size);
  const { openLines } = settings;

  return <p className={`print ${kind} size-${size}${openLines ? " open-lines" : ""}`}>{children}</p>;
}
