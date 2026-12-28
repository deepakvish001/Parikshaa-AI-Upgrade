import type { ReactNode } from "react";

interface NoticeProps {
  title: string;
  kind: "meeting" | "camp" | "water";
  seats?: number;
  children?: ReactNode;
}

export default function Notice({ title, kind, seats, children }: NoticeProps) {
  return (
    <article className={`notice ${kind}`}>
      <h2>{title}</h2>
      {seats !== undefined && <p className="seats">Seats left: {seats}</p>}
      {children ? <div className="details">{children}</div> : null}
    </article>
  );
}
