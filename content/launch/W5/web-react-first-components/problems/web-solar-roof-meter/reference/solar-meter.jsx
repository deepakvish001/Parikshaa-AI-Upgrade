import { today } from "./solar";

export default function SolarMeter() {
  return (
    <section className="meter">
      <span className="sun" style={{ width: 44, height: 44, backgroundColor: "#ffc52e" }}></span>
      <h2 className="day">{today.name}</h2>
      <p className="reading"><strong>{today.percent}%</strong> of a full sunny day</p>
      <div className="track" style={{ width: 280 }}>
        <div className="bar" style={{ width: `${today.percent}%`, backgroundColor: today.colour }}></div>
      </div>
    </section>
  );
}
