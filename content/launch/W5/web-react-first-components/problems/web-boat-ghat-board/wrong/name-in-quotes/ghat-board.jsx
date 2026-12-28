import { boat } from "./boats";

export default function GhatBoard() {
  return (
    <section className="board">
      <h2>{"boat.name"}</h2>
      <p className="time">{"boat.time"}</p>
      <p className="seats">Seats left: {boat.seats}</p>
      <p className="family">Family of four: ₹{boat.fare * 4}</p>
    </section>
  );
}
