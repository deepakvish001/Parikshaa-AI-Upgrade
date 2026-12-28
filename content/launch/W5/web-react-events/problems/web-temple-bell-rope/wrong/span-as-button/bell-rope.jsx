import BellPicture from "./bell-picture";

export default function BellRope({ bell, onRing }) {
  return (
    <div className="bell">
      <BellPicture />
      <span role="button" tabIndex={0} className="rope" onClick={onRing}>Ring the {bell}</span>
    </div>
  );
}
