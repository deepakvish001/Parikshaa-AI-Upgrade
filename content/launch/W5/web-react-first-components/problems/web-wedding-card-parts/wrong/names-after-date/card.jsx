import Blessing from "./blessing";
import Couple from "./couple";
import { DateLine, Venue } from "./details";

export default function Card() {
  return (
    <article className="invite">
      <Blessing />
      <DateLine />
      <Couple />
      <Venue />
    </article>
  );
}
