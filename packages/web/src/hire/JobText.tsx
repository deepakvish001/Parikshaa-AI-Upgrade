import { Fragment, type ReactNode } from "react";

/**
 * A company's own words (a job's description, a note to candidates), with the little Markdown they are written in:
 * headings, lists, **bold** and web addresses. Everything else is text as it stands: nothing written there can become
 * markup of the page. Links open apart and are not vouched for (§10 S21).
 */
const LINK = /(\*\*[^*\n]+\*\*|https:\/\/[^\s<>()"']+[^\s<>()"'.,;:!?])/g;
function inline(text: string): ReactNode {
  return text.split(LINK).map((part, i) =>
    part.startsWith("**") && part.endsWith("**") && part.length > 4 ? (
      <b key={i}>{part.slice(2, -2)}</b>
    ) : i % 2 === 1 ? (
      <a key={i} href={part} target="_blank" rel="noopener noreferrer nofollow ugc">
        {part}
      </a>
    ) : (
      <Fragment key={i}>{part}</Fragment>
    ),
  );
}

type Block = { readonly kind: "p" | "h" | "ul" | "ol"; readonly lines: string[] };
function blocks(source: string): readonly Block[] {
  const out: Block[] = [];
  let open: Block | null = null;
  const add = (kind: Block["kind"], line: string, alone = false) => {
    if (open === null || open.kind !== kind || alone) out.push((open = { kind, lines: [] }));
    open.lines.push(line);
    if (alone) open = null;
  };
  for (const raw of source.split(/\r?\n/)) {
    const line = raw.trim();
    const bullet = /^[-*•]\s+(.*)$/.exec(line);
    const number = /^\d{1,2}[.)]\s+(.*)$/.exec(line);
    const heading = /^#{1,6}\s+(.*)$/.exec(line);
    if (line === "") open = null;
    else if (heading !== null) add("h", heading[1]!.replace(/\*\*/g, ""), true);
    else if (bullet !== null) add("ul", bullet[1]!);
    else if (number !== null) add("ol", number[1]!);
    else add("p", line);
  }
  return out;
}

export function JobText({ source }: { readonly source: string }) {
  return (
    <div className="hj-prose">
      {blocks(source).map(({ kind, lines }, i) => {
        if (kind === "h") return <h3 key={i}>{lines[0]}</h3>;
        if (kind === "p")
          return (
            <p key={i}>
              {lines.map((line, j) => (
                <Fragment key={j}>
                  {j === 0 ? null : <br />}
                  {inline(line)}
                </Fragment>
              ))}
            </p>
          );
        const List = kind;
        return (
          <List key={i}>
            {lines.map((line, j) => (
              <li key={j}>{inline(line)}</li>
            ))}
          </List>
        );
      })}
    </div>
  );
}
