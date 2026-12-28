import { useId, useReducer, useState } from "react";
import { meter, type Action, type Ride } from "./meter";

const places = ["Station Road", "Gandhi Chowk", "Bus Stand"];
const first: readonly Ride[] = [{ kind: "free" }];

/** Every ride state is kept, so that Undo can go back to the one before. */
function keep(rides: readonly Ride[], action: Action | { type: "undo" }): readonly Ride[] {
  if (action.type === "undo") return rides.length > 1 ? rides.slice(0, -1) : rides;
  const ride = rides[rides.length - 1];
  const next = meter(ride, action);
  return next === ride ? rides : [...rides, next];
}

function words(ride: Ride): string {
  switch (ride.kind) {
    case "free":
      return "Free";
    case "riding":
      return `On a ride from ${ride.from}`;
    case "waiting":
      return `Waiting, came from ${ride.from}`;
    case "toPay":
      return `To pay: ₹${ride.fare}`;
  }
}

function Auto({ id, driver }: { id: string; driver: string }) {
  const [rides, send] = useReducer(keep, first);
  const [from, setFrom] = useState(places[0]);
  const [km, setKm] = useState(4);
  const [minutes, setMinutes] = useState(5);
  const title = useId();
  const ride = rides[rides.length - 1];

  return (
    <section className="auto" id={id} aria-labelledby={title}>
      <h2 id={title}>{driver}'s auto</h2>
      <div className="meter">
        <p className="state" role="status">{words(ride)}</p>
        <p className="count">Km <b className="km">{ride.kind === "free" ? 0 : ride.km}</b></p>
        <p className="count">Minutes <b className="minutes">{ride.kind === "free" ? 0 : ride.minutes}</b></p>
      </div>
      <div className="line">
        <label>
          Place
          <select value={from} onChange={(e) => setFrom(e.target.value)}>
            {places.map((place) => <option key={place}>{place}</option>)}
          </select>
        </label>
        <button type="button" onClick={() => send({ type: "start", from })}>Start</button>
      </div>
      <div className="line">
        <label>
          Next km
          <select value={km} onChange={(e) => setKm(Number(e.target.value))}>
            {[1, 2.5, 4].map((n) => <option key={n}>{n}</option>)}
          </select>
        </label>
        <button type="button" onClick={() => send({ type: "drive", km })}>Drive</button>
      </div>
      <div className="line">
        <label>
          Minutes waited
          <select value={minutes} onChange={(e) => setMinutes(Number(e.target.value))}>
            {[0, 5, 12].map((n) => <option key={n}>{n}</option>)}
          </select>
        </label>
        <button type="button" onClick={() => send({ type: "goOn", minutes })}>Go on</button>
      </div>
      <div className="ends">
        <button type="button" onClick={() => send({ type: "halt" })}>Halt</button>
        <button type="button" onClick={() => send({ type: "finish" })}>Finish</button>
        <button type="button" onClick={() => send({ type: "paid" })}>Paid</button>
      </div>
      <div className="back">
        <span className="steps">Steps to undo: {rides.length - 1}</span>
        <button type="button" onClick={() => send({ type: "undo" })}>Undo</button>
      </div>
    </section>
  );
}

export default function MeterPage() {
  return (
    <>
      <h1>Auto meters</h1>
      <p className="intro">₹30 to start, ₹16 a km, ₹2 a minute of waiting.</p>
      <div className="stand">
        <Auto id="raju" driver="Raju" />
        <Auto id="salma" driver="Salma" />
      </div>
    </>
  );
}
