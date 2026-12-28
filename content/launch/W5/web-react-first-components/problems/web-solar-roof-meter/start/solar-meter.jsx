import { today } from "./solar";

export default function SolarMeter() {
  return (
    <section className="meter">
      <span className="sun" style={{ width: 44, height: 44, backgroundColor: "#ffc52e" }}></span>
      <h2 className="day">{today.name}</h2>
      <p className="reading"><strong>{today.percent}%</strong> of a full sunny day</p>
      {/* Your code: a style on the track, and one on the bar. */}
      <div className="track">
        <div className="bar"></div>
      </div>
    </section>
  );
}
