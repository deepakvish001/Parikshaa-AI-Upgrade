interface Props {
  /** What the box is for, as it is read out. */
  name: string;
  ticked: boolean | "mixed";
  onPress: () => void;
}

export default function TickBox({ name, ticked, onPress }: Props) {
  return (
    <button type="button" role="checkbox" className="tick" aria-label={name} aria-checked={ticked} onClick={onPress}>
      <span aria-hidden="true">{ticked === "mixed" ? "–" : ticked ? "✓" : ""}</span>
    </button>
  );
}
