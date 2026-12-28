import { boat } from "./boats";

const name = boat.name;
const time = boat.time;
const seats = boat.seats;
const family = boat.fare * 4;

export default function GhatBoard() {
  return (
    <section className="board">
      <h2>{name}</h2>
      <p className="time">{time}</p>
      <p className="seats">Seats left: {seats}</p>
      <p className="family">Family of four: ₹{family}</p>
    </section>
  );
}
