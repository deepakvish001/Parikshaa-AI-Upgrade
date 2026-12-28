import { useState } from "react";
import BagBadge from "./bag-badge";
import PaySlip from "./pay-slip";
import Shelf from "./shelf";

const none = { bag: {}, count: 0, total: 0 };

export default function Counter() {
  const [copy, setCopy] = useState(none);

  return (
    <div className="counter">
      <BagBadge count={copy.count} onEmpty={() => setCopy(none)} />
      <Shelf onBag={setCopy} />
      <PaySlip bag={copy.bag} total={copy.total} onTakeOut={copy.takeOut} />
    </div>
  );
}
