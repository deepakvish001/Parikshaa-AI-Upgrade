import Blessing from "./blessing";
import Couple from "./couple";
import { DateLine } from "./details";

export default function Card() {
  return (
    <article className="invite">
      <Blessing />
      <Couple />
      <DateLine />
      <p className="venue"><strong>Shanti Garden</strong> Station Road, Ujjain</p>
    </article>
  );
}
