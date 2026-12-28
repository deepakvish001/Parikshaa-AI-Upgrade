import { useState } from "react";
import { readLedger } from "./ledger";

export default function LedgerDesk({ book }) {
  const [balance, setBalance] = useState(() => readLedger(book));
  const [amount, setAmount] = useState("");

  function handleAdd(event) {
    event.preventDefault();
    const rupees = Number(amount);
    if (!Number.isInteger(rupees) || rupees < 1) return;
    setBalance(balance + rupees);
    setAmount("");
  }

  return (
    <section className="desk">
      <h2>Balance</h2>
      <p className="balance" id="balance" aria-live="polite">₹{balance}</p>
      <form className="add" onSubmit={handleAdd}>
        <label htmlFor="amount">Amount</label>
        <input id="amount" inputMode="numeric" autoComplete="off" value={amount} onChange={(event) => setAmount(event.target.value)} />
        <button>Add</button>
      </form>
      <button type="button" onClick={() => setBalance(readLedger(book))}>Rub out</button>
    </section>
  );
}
