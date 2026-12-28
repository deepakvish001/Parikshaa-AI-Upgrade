import { useState } from "react";

const camps = [
  { name: "Pine Camp", height: "2,180 m", x: 178, y: 214 },
  { name: "Lake Camp", height: "2,940 m", x: 338, y: 142 },
  { name: "Ridge Camp", height: "3,410 m", x: 478, y: 92 },
];

export default function TrailMap() {
  const [camp, setCamp] = useState(camps[0]!);

  return (
    <div className="map">
      <svg viewBox="0 0 640 300" role="img" aria-label="Trail from the village over three camps to Deodar Pass">
        <rect width="640" height="300" fill="#cfe0c3" />
        <path d="M250 300C270 190 330 60 450 0h190v300Z" fill="#dcd9b8" />
        <path d="M400 300c-10-120 60-220 150-300h90v300Z" fill="#e9e0c8" />
        <g fill="none" stroke="#8d9a70" strokeWidth="1.5" opacity=".7">
          <path d="M210 300C230 170 300 50 420 0M290 300C300 200 360 70 480 0M345 300C350 200 410 80 515 0M440 300c0-110 50-190 140-300M495 300c5-90 40-160 145-240M560 300c5-60 30-100 80-140" />
          <path d="M20 40c60-30 130-10 120 30S30 110 20 40ZM45 48c35-16 75-6 70 18s-66 22-70-18Z" />
        </g>
        <path d="M0 250C90 230 130 270 210 262S330 220 330 180" fill="none" stroke="#5fa3bd" strokeWidth="6" strokeLinecap="round" />
        <ellipse cx="332" cy="170" rx="38" ry="15" fill="#5fa3bd" />
        <g fill="#4d7f69">
          <path d="m60 200 14-30 14 30ZM92 212l12-26 12 26ZM118 176l13-28 13 28ZM226 176l13-28 13 28ZM256 214l12-26 12 26ZM206 128l12-26 12 26Z" />
        </g>
        <path d="m556 66 34-52 38 52Z" fill="#7d8b84" />
        <path d="m578 32 12-18 14 19-8 5-7-6Z" fill="#fff" />
        <path d="M50 262C100 200 140 236 178 214S250 150 338 142 410 128 478 92 540 80 572 66" fill="none" stroke="#b3400a" strokeWidth="4" strokeDasharray="10 7" strokeLinecap="round" />
        <circle cx="50" cy="262" r="7" fill="#17271f" />
        <g fill="#17271f" fontSize="15" fontWeight="600">
          <text x="64" y="284">Village</text>
          <text x="522" y="88">Deodar Pass</text>
        </g>
        {camps.map((one) => (
          <g key={one.name} transform={`translate(${one.x} ${one.y})`}>
            {one === camp && <circle r="21" fill="#b3400a" opacity=".28" />}
            <path d="M-12 8 0-12 12 8Z" fill={one === camp ? "#b3400a" : "#fff"} stroke="#17271f" strokeWidth="2" strokeLinejoin="round" />
          </g>
        ))}
      </svg>
      <div className="camps">
        {camps.map((one) => (
          <button key={one.name} type="button" aria-pressed={one === camp} onClick={() => setCamp(one)}>{one.name}</button>
        ))}
      </div>
      <p id="camp">{camp.name}, {camp.height}</p>
    </div>
  );
}
