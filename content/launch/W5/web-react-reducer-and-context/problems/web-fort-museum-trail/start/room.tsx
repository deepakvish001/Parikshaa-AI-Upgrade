import type { ReactNode } from "react";

interface Props {
  name: string;
  /** Such as "4:30 pm". Most rooms do not say. */
  closes?: string;
  /** What stands in the room: text, other rooms, anything. */
  children?: ReactNode;
}

export default function Room({ name, closes, children }: Props) {
  // The room knows only itself, not the rooms around it.
  return (
    <section className="room">
      <h2>{name}</h2>
      <p className="trail">{name}</p>
      <p className="closes">{closes ? `Closes ${closes}` : "Ask at the gate"}</p>
      {children}
    </section>
  );
}
