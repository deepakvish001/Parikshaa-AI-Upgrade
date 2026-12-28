import { useState, type ReactNode } from "react";
import PrintText from "./print-text";
import type { StoryText } from "./stories";

function PullQuote({ children }: { children: ReactNode }) {
  return (
    <aside className="pull">
      <PrintText kind="quote">{children}</PrintText>
    </aside>
  );
}

function Picture({ caption }: { caption: string }) {
  return (
    <figure>
      <svg viewBox="0 0 640 230" role="img" aria-label="A footbridge over the river">
        <path d="M0 150 130 70 250 140 400 50 640 150V230H0Z" fill="#9db7a6" />
        <path d="M0 175H640V230H0Z" fill="#5d8a99" />
        <path d="M60 178V90M580 178V90M60 92Q320 210 580 92M40 160H600" fill="none" stroke="#3a2c1e" strokeWidth="7" />
        <path d="M130 121V160M200 142V160M270 150V160M370 150V160M440 142V160M510 121V160" stroke="#3a2c1e" strokeWidth="3" />
      </svg>
      <figcaption><PrintText kind="caption">{caption}</PrintText></figcaption>
    </figure>
  );
}

export default function Story({ story, picture = false }: { story: StoryText; picture?: boolean }) {
  const [opened, setOpened] = useState(false);

  return (
    <article className="story">
      <p className="kicker">{story.kicker}</p>
      <h2>{story.title}</h2>
      {picture && <Picture caption={story.caption} />}
      <PrintText kind="body">{story.first}</PrintText>
      {picture ? <PullQuote>{story.quote}</PullQuote> : null}
      <PrintText kind="body">{story.second}</PrintText>
      {!picture && <PrintText kind="caption">{story.caption}</PrintText>}
      {picture && !opened && <button type="button" className="more" onClick={() => setOpened(true)}>Read on</button>}
      {opened && <PrintText kind="body">{story.rest}</PrintText>}
    </article>
  );
}
