// The picture on the tag. Nothing to change here.
export default function Rakhi() {
  return (
    <svg className="rakhi" viewBox="0 0 116 78" aria-hidden="true">
      <path d="M0 39 Q20 26 40 39 T116 39" fill="none" stroke="#f3c14b" strokeWidth="4" />
      {[0, 45, 90, 135].map((turn) => (
        <ellipse key={turn} cx="58" cy="39" rx="35" ry="11" fill="#e8447f" transform={`rotate(${turn} 58 39)`} />
      ))}
      <circle cx="58" cy="39" r="17" fill="#f3c14b" />
      <circle cx="58" cy="39" r="8" fill="#a30f47" />
    </svg>
  );
}
