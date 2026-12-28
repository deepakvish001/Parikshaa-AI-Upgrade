import { useState } from "react";
import { Kiosk, OtherLanguage, useKiosk } from "./kiosk";
import Switches from "./switches";
import type { WordKey } from "./words";

export default function Office() {
  return (
    <Kiosk>
      <Desk />
    </Kiosk>
  );
}

const services: readonly WordKey[] = ["birth", "land", "water", "pension"];

function Desk() {
  const { say } = useKiosk();
  const [papers, setPapers] = useState(1);
  return (
    <div className="desk">
      <header className="bar">
        <h1>{say("office")}</h1>
        <Switches />
      </header>
      <main className="work">
        <section>
          <h2>{say("welcome")}</h2>
          <ul className="services">
            {services.map((key) => <li key={key}>{say(key)}</li>)}
          </ul>
        </section>
        <section className="file">
          <h2>{say("file")}</h2>
          <p id="papers">{say("papers", papers)}</p>
          <p id="bring">{say("bring", papers)}</p>
          <div className="buttons">
            <button type="button" onClick={() => setPapers(papers + 1)}>{say("add")}</button>
            <button type="button" onClick={() => setPapers(Math.max(0, papers - 1))}>{say("take")}</button>
          </div>
        </section>
      </main>
      <aside className="side">
        <h2>{say("visitor")}</h2>
        <OtherLanguage>
          <Screen papers={papers} />
        </OtherLanguage>
      </aside>
    </div>
  );
}

/** What the visitor sees on the other side of the desk. */
function Screen({ papers }: { papers: number }) {
  const { say, look } = useKiosk();
  return (
    <div className="screen">
      <p className="screen-ask">{say("welcome")}</p>
      <p className="screen-papers">{say("papers", papers)}</p>
      <p className="screen-look">{say(look === "night" ? "nightNow" : "dayNow")}</p>
    </div>
  );
}
