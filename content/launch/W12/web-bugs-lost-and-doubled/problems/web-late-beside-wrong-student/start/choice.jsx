export default function Choice({ label, options, chosen, onChoose }) {
  return (
    <div className="choice" role="group" aria-label={label}>
      <span>{label}</span>
      {options.map((option) => (
        <button key={option} type="button" aria-pressed={option === chosen} onClick={() => onChoose(option)}>
          {option}
        </button>
      ))}
    </div>
  );
}
