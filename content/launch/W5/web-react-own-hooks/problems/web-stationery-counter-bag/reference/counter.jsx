import BagBadge from "./bag-badge";
import PaySlip from "./pay-slip";
import Shelf from "./shelf";
import { useBag } from "./use-bag";

export default function Counter() {
  // One call, so one bag. The parts below get what they need of it.
  const { bag, count, total, putIn, takeOut, empty } = useBag();

  return (
    <div className="counter">
      <BagBadge count={count} onEmpty={empty} />
      <Shelf bag={bag} onPutIn={putIn} />
      <PaySlip bag={bag} total={total} onTakeOut={takeOut} />
    </div>
  );
}
