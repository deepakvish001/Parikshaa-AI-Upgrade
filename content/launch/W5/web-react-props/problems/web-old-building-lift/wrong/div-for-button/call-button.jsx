export default function CallButton({ floor, isHere, onCall }) {
  return (
    <div className="call" aria-pressed={isHere} onClick={() => onCall(floor)}>
      Floor {floor}
    </div>
  );
}
