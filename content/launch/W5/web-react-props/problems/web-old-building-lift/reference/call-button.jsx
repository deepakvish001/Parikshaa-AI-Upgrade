export default function CallButton({ floor, isHere, onCall }) {
  return (
    <button type="button" className="call" aria-pressed={isHere} onClick={() => onCall(floor)}>
      Floor {floor}
    </button>
  );
}
