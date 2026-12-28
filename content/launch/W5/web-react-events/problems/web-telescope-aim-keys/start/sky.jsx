import { stars } from "./stars";

export default function Sky({ aim }) {
  const star = stars.find((one) => one.across === aim.across && one.up === aim.up);
  return (
    <>
      <svg className="sky" viewBox="-23 -23 46 46" aria-hidden="true">
        {stars.map((one) => (
          <circle key={one.name} cx={one.across} cy={-one.up} r={one === star ? 1.3 : 0.65} fill={one === star ? "#ffc46b" : "#fff"} />
        ))}
        <g transform={`translate(${aim.across} ${-aim.up})`} fill="none" stroke="#ff8f6b" strokeWidth="0.45">
          <circle r="2.6" />
          <path d="M-4.4 0h2.8M1.6 0h2.8M0 -4.4v2.8M0 1.6v2.8" />
        </g>
      </svg>
      <div className="reading" aria-live="polite">
        <p id="aim">{`Across ${aim.across}, up ${aim.up}`}</p>
        <p id="view">{star ? `In view: ${star.name}` : "In view: dark sky"}</p>
      </div>
    </>
  );
}
