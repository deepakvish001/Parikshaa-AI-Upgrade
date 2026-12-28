"use client";

import { river, wards } from "@/lib/ward-shapes";

// Says that the code of the map has come and has begun to run.
document.documentElement.dataset.map = "loaded";

// On a small screen the names are drawn larger.
const nameSize = window.innerWidth < 640 ? 32 : 20;

// Stands in for a slow phone, which needs a moment to get all the houses ready.
await new Promise((resolve) => setTimeout(resolve, 700));

export function WardMap() {
  return (
    <svg className="map-place" viewBox="0 0 800 600" role="img" aria-label="Map of the five wards of Nadipur">
      <path d={river} fill="none" stroke="#5b9aa0" strokeWidth="52" />
      {wards.map((ward) => (
        <g key={ward.name}>
          <polygon points={ward.edge} fill={ward.color} stroke="#fff" strokeWidth="3" />
          <path d={ward.houses} fill="#5c554b" opacity="0.45" />
          <text x={ward.label[0]} y={ward.label[1]} fontSize={nameSize} fontWeight="700" textAnchor="middle" stroke="#fff" strokeWidth="5" paintOrder="stroke">
            {ward.name}
          </text>
        </g>
      ))}
    </svg>
  );
}
