import { useEffect, useRef, useState } from "react";

export default function EntryForm({ last, onAdd, onTakeBack }) {
  const [name, setName] = useState("");
  const [amount, setAmount] = useState("");
  const [message, setMessage] = useState("");

  const nameField = useRef(null);
  const amountField = useRef(null);

  useEffect(() => {
    if (message !== "") {
      amountField.current.focus();
      amountField.current.select();
    }
  }, [message]);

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
    nameField.current.focus();
  }

  function correct() {
    setName(last.name);
    setAmount(String(last.amount));
    setMessage("");
    onTakeBack();
    amountField.current.focus();
  }

  return (
    <form className="entry" onSubmit={add}>
      <label>
        Name
        <input ref={nameField} autoComplete="off" value={name} onChange={(event) => setName(event.target.value)} />
      </label>
      <label>
        Amount in rupees
        <input ref={amountField} autoComplete="off" inputMode="numeric" value={amount} onChange={(event) => setAmount(event.target.value)} />
      </label>
      {message !== "" && <p role="alert">{message}</p>}
      <div className="buttons">
        <button type="submit">Add</button>
        <button type="button" disabled={!last} onClick={correct}>Correct the last entry</button>
      </div>
    </form>
  );
}
