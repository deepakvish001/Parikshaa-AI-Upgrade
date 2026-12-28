import BellPicture from "./bell-picture";

export default function BellRope({ bell, onRing }) {
  return (
    <div className="bell">
      <BellPicture />
      <button type="button" className="rope" onClick={() => onRing}>Ring the {bell}</button>
    </div>
  );
}
