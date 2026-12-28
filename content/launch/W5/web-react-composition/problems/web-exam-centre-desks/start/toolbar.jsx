import CornerMenu from "./corner-menu";

export default function Toolbar({ candidate, seat, onCall }) {
  return (
    <div className="toolbar">
      <span className="badge">Seat {seat}</span>
      <CornerMenu candidate={candidate} onCall={onCall} />
    </div>
  );
}
