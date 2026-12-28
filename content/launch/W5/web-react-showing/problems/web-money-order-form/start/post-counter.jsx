import { useState } from "react";
import OrderForm from "./order-form";

// Given. It remembers the two choices, and shows what lands on the counter.
export default function PostCounter() {
  const [messageOpen, setMessageOpen] = useState(false);
  const [secretWanted, setSecretWanted] = useState(false);
  const [handed, setHanded] = useState(null);

  function handOver(event) {
    event.preventDefault();
    setHanded([...new FormData(event.target)].filter(([, value]) => value !== ""));
  }

  return (
    <>
      <OrderForm
        messageOpen={messageOpen}
        onMessage={() => setMessageOpen(!messageOpen)}
        secretWanted={secretWanted}
        onSecret={() => setSecretWanted(!secretWanted)}
        onHandOver={handOver}
      />
      {handed && (
        <section className="counter" aria-live="polite">
          <h2>On the counter</h2>
          {handed.length === 0 ? <p>An empty form.</p> : <dl>{handed.map(([name, value]) => <div key={name}><dt>{name}</dt><dd>{value}</dd></div>)}</dl>}
        </section>
      )}
    </>
  );
}
