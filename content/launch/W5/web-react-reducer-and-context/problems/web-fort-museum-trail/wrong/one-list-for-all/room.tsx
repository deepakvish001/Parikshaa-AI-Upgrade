import { createContext, useContext } from "react";
import type { ReactNode } from "react";

interface Props {
  name: string;
  /** Such as "4:30 pm". Most rooms do not say. */
  closes?: string;
  /** What stands in the room: text, other rooms, anything. */
  children?: ReactNode;
}

interface Around {
  trail: readonly string[];
  closes?: string;
}

// What a room gives to all that stands in it. Outside every room there is nothing yet.
const AroundContext = createContext<Around>({ trail: [] });

// One list for the whole plan.
const walked: string[] = [];

const headings = ["h2", "h3", "h4", "h5", "h6"] as const;

export default function Room({ name, closes, children }: Props) {
  const around = useContext(AroundContext);
  const Heading = headings[Math.min(around.trail.length, headings.length - 1)];
  if (around.trail.length === 0) walked.length = 0;
  walked.push(name);
  const here: Around = { trail: [...walked], closes: closes ?? around.closes };

  return (
    <section className="room">
      <Heading>{name}</Heading>
      <p className="trail">{here.trail.join(" › ")}</p>
      <p className="closes">{here.closes ? `Closes ${here.closes}` : "Ask at the gate"}</p>
      <AroundContext value={here}>{children}</AroundContext>
    </section>
  );
}
