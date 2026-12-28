import type { ReactNode } from "react";

interface NoticeProps {
  title: string;
  kind: "meeting" | "camp" | "water";
  seats?: number;
  children?: ReactNode;
}

export default function Notice({ title, kind, seats = 0, children }: NoticeProps) {
  return (
    <article className={`notice ${kind}`}>
      <h2>{title}</h2>
      <p className="seats">Seats left: {seats}</p>
      <div className="details">{children}</div>
    </article>
  );
}
