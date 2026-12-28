import { useEffect, useState } from "react";
import { sendSms } from "./sms";
import { sweets } from "./sweets";

export default function SweetOrder() {
  const [sweetId, setSweetId] = useState("laddu");
  const [boxes, setBoxes] = useState(1);
  const [mobile, setMobile] = useState("98200 14141");
  const [total, setTotal] = useState(0);
  const [ordered, setOrdered] = useState(false);

  const sweet = sweets.find((one) => one.id === sweetId);
  const count = boxes === 1 ? "1 box" : `${boxes} boxes`;

  // Your code: one press of Order should send one message. This page sends more, and then none.
  useEffect(() => {
    setTotal(boxes * sweet.price);
  }, [boxes, sweet]);

  useEffect(() => {
    if (ordered) sendSms(mobile, `Order: ${count} of ${sweet.name}, ₹${total}`);
  }, [ordered, mobile, count, sweet, total]);

  return (
    <div className="order">
      <div className="field">
        <label htmlFor="sweet">Sweet</label>
        <select id="sweet" value={sweetId} onChange={(event) => setSweetId(event.target.value)}>
          {sweets.map((one) => <option key={one.id} value={one.id}>{one.name}, ₹{one.price} a box</option>)}
        </select>
      </div>
      <div className="field">
        <span className="name">Boxes</span>
        <div className="boxes">
          <button type="button" aria-label="One box less" disabled={boxes === 1} onClick={() => setBoxes(boxes - 1)}>−</button>
          <output>{boxes}</output>
          <button type="button" aria-label="One more box" onClick={() => setBoxes(boxes + 1)}>+</button>
        </div>
      </div>
      <div className="field">
        <label htmlFor="mobile">Mobile</label>
        <input id="mobile" inputMode="tel" value={mobile} onChange={(event) => setMobile(event.target.value)} />
      </div>
      <p className="total" id="total" aria-live="polite">{count}, ₹{total}</p>
      <button type="button" className="send" disabled={mobile === ""} onClick={() => setOrdered(true)}>Order</button>
    </div>
  );
}
