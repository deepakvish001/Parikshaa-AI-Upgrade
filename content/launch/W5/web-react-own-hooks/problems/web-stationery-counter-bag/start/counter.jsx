import BagBadge from "./bag-badge";
import PaySlip from "./pay-slip";
import Shelf from "./shelf";

export default function Counter() {
  // Your code: all three parts should speak of the same bag.
  return (
    <div className="counter">
      <BagBadge />
      <Shelf />
      <PaySlip />
    </div>
  );
}
