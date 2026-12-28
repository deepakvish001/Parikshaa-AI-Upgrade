import BagBadge from "./bag-badge";
import PaySlip from "./pay-slip";
import Shelf from "./shelf";
import { useBag } from "./use-bag";

export default function Counter() {
  const { bag, count, total, putIn, takeOut } = useBag();

  return (
    <div className="counter">
      <BagBadge count={count} />
      <Shelf bag={bag} onPutIn={putIn} />
      <PaySlip bag={bag} total={total} onTakeOut={takeOut} />
    </div>
  );
}
