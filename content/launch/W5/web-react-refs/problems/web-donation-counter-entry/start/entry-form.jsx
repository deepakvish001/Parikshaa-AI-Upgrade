import { useState } from "react";

export default function EntryForm({ last, onAdd, onTakeBack }) {
  const [name, setName] = useState("");
  const [amount, setAmount] = useState("");
  const [message, setMessage] = useState("");

  // The book is right after every step. The cursor stays where it was.
  function add(event) {
    event.preventDefault();
    if (!/^[1-9]\d*$/.test(amount)) {
      setMessage("Write the amount in whole rupees, like 250.");
      return;
    }
    onAdd({ name: name.trim() || "A well-wisher", amount: Number(amount) });
    setName("");
    setAmount("");
    setMessage("");
  }

  function correct() {
    setName(last.name);
    setAmount(String(last.amount));
    setMessage("");
    onTakeBack();
  }

  return (
    <form className="entry" onSubmit={add}>
      <label>
        Name
        <input autoComplete="off" value={name} onChange={(event) => setName(event.target.value)} />
      </label>
      <label>
        Amount in rupees
        <input autoComplete="off" inputMode="numeric" value={amount} onChange={(event) => setAmount(event.target.value)} />
      </label>
      {message !== "" && <p role="alert">{message}</p>}
      <div className="buttons">
        <button type="submit">Add</button>
        <button type="button" disabled={!last} onClick={correct}>Correct the last entry</button>
      </div>
    </form>
  );
}
