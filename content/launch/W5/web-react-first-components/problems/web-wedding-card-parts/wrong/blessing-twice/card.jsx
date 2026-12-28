import Blessing from "./blessing";
import Couple from "./couple";
import { DateLine, Venue } from "./details";

export default function Card() {
  return (
    <article className="invite">
      <Blessing />
      <Couple />
      <DateLine />
      <Venue />
      <Blessing />
    </article>
  );
}
