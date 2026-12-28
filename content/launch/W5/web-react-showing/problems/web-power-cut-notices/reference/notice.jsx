const looks = {
  cut: { label: "Power cut", icon: "✕", name: "cut" },
  repair: { label: "Repair work", icon: "…", name: "repair" },
  back: { label: "Power is back", icon: "✓", name: "back" },
};
const plain = { label: "Notice", icon: "i", name: "plain" };

export default function Notice({ kind, text, urgent }) {
  const look = looks[kind] ?? plain;

  return (
    <article className={`notice ${look.name}${urgent ? " urgent" : ""}`}>
      <span className="icon" aria-hidden="true">{look.icon}</span>
      <h2 className="label">{look.label}</h2>
      <p className="text">{text}</p>
    </article>
  );
}
