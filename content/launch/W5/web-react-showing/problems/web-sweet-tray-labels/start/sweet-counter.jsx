import { useState } from "react";
import TrayLabel from "./tray-label";

// Given. The buttons choose a counter; look only at the <TrayLabel … /> lines.
export default function SweetCounter() {
  const [counter, setCounter] = useState("front");

  return (
    <>
      <header className="top">
        <h1>Madhur Sweets</h1>
        <div className="counters">
          <button type="button" aria-pressed={counter === "front"} onClick={() => setCounter("front")}>Front counter</button>
          <button type="button" aria-pressed={counter === "back"} onClick={() => setCounter("back")}>Back counter</button>
        </div>
      </header>
      {counter === "front" ? (
        <div className="glass">
          <div className="tray">
            <Plate shape="diamond" colour="#f3ead6" edge="#cbbd9c" />
            <TrayLabel name="Kaju katli" price={960} sugarFree={false} nuts={true} />
          </div>
          <div className="tray">
            <Plate shape="ball" colour="#fffdf6" edge="#d9d2bf" />
            <TrayLabel name="Rasgulla" price={320} sugarFree={false} nuts={false} />
          </div>
          <div className="tray">
            <Plate shape="block" colour="#8a4a2c" edge="#5c2c17" dot="#f2d9a6" />
            <TrayLabel name="Anjeer roll" price={1100} sugarFree={true} nuts={true} />
          </div>
          <div className="tray">
            <Plate shape="spiral" colour="#ef8a17" edge="#b85a06" />
            <TrayLabel name="Jalebi" price={280} sugarFree={false} nuts={false} />
          </div>
        </div>
      ) : (
        <div className="glass">
          <div className="tray">
            <Plate shape="block" colour="#fbefc4" edge="#d3bd74" dot="#c9772b" />
            <TrayLabel name="Stevia sandesh" price={540} sugarFree={true} nuts={false} />
          </div>
          <div className="tray">
            <Plate shape="diamond" colour="#a9c56b" edge="#6f8f35" />
            <TrayLabel name="Pista barfi" price={980} sugarFree={false} nuts={true} />
          </div>
          <div className="tray">
            <Plate shape="block" colour="#e6a93a" edge="#a8701a" />
            <TrayLabel name="Mysore pak" price={620} sugarFree={false} nuts={false} />
          </div>
          <div className="tray">
            <Plate shape="ball" colour="#6b3420" edge="#3f1b0e" dot="#e8c48f" />
            <TrayLabel name="Khajur ladoo" price={860} sugarFree={true} nuts={true} />
          </div>
        </div>
      )}
    </>
  );
}

const places = [[70, 66], [103, 70], [137, 70], [170, 66], [86, 45], [120, 47], [154, 45], [120, 25]];

function Plate({ shape, colour, edge, dot }) {
  return (
    <svg className="plate" viewBox="0 0 240 112" aria-hidden="true">
      <ellipse cx="120" cy="80" rx="112" ry="27" fill="#8f9aa6" />
      <ellipse cx="120" cy="76" rx="112" ry="27" fill="#dfe5ea" />
      <ellipse cx="120" cy="76" rx="92" ry="19" fill="#bcc6cf" />
      {places.map(([x, y]) => (
        <g key={x + "-" + y} transform={`translate(${x} ${y})`} fill={colour} stroke={edge} strokeWidth="2" strokeLinejoin="round">
          {shape === "diamond" && <path d="M0-13 21 0 0 13-21 0z" />}
          {shape === "ball" && <circle r="16" />}
          {shape === "block" && <rect x="-16" y="-12" width="32" height="24" rx="5" />}
          {shape === "spiral" && <path d="M4 2a5 5 0 1 0-6 4 11 11 0 1 0-8-12 17 15 0 1 0 28-2" fill="none" stroke={colour} strokeWidth="6" strokeLinecap="round" />}
          {dot && <circle r="4" fill={dot} stroke="none" />}
        </g>
      ))}
    </svg>
  );
}
