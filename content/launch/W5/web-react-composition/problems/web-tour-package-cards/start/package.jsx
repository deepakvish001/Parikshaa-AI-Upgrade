export default function Package({ value, title, hint, disabled = false }) {
  // A card to look at. It does not know which group it stands in.
  return (
    <div className="package">
      <span className="package-title">{title}</span>
      <span className="package-hint">{hint}</span>
    </div>
  );
}
