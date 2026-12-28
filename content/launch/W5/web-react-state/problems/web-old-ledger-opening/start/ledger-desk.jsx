import { useState } from "react";
import { readLedger } from "./ledger";

export default function LedgerDesk({ book }) {
  // Your code: the desk works, but look at the trips while you type. Rub out does nothing yet.
  const opening = readLedger(book);
  const [added, setAdded] = useState(0);
  const [amount, setAmount] = useState("");

  function handleAdd(event) {
    event.preventDefault();
    const rupees = Number(amount);
    if (!Number.isInteger(rupees) || rupees < 1) return;
    setAdded(added + rupees);
    setAmount("");
  }

  return (
    <section className="desk">
      <h2>Balance</h2>
      <p className="balance" id="balance" aria-live="polite">₹{opening + added}</p>
      <form className="add" onSubmit={handleAdd}>
        <label htmlFor="amount">Amount</label>
        <input id="amount" inputMode="numeric" autoComplete="off" value={amount} onChange={(event) => setAmount(event.target.value)} />
        <button>Add</button>
      </form>
      <button type="button">Rub out</button>
    </section>
  );
}
