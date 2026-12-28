import Toolbar from "./toolbar";

export default function Header({ candidate, seat, onCall }) {
  return (
    <header className="desk-top">
      <h2>{candidate}'s desk</h2>
      <Toolbar candidate={candidate} seat={seat} onCall={onCall} />
    </header>
  );
}
