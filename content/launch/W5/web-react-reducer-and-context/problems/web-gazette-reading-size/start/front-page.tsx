import SizePicker from "./size-picker";
import Story from "./story";
import { bridge, library } from "./stories";

/** Knows nothing about the reading size, and does not need to. */
export default function FrontPage() {
  return (
    <div className="page">
      <header className="masthead">
        <h1>Nadipur Gazette</h1>
        <p className="issue">Sunday paper for the town and nine villages</p>
      </header>
      <SizePicker place="top" />
      <main className="columns">
        <Story story={bridge} picture />
        <Story story={library} />
      </main>
      <footer className="foot">
        <SizePicker place="foot" />
      </footer>
    </div>
  );
}
