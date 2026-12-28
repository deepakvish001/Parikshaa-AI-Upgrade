import { useEffect, useState } from "react";
import Choice from "./choice";
import Meter from "./meter";
import RollList from "./roll-list";
import { askRollCall, takeOff } from "./office";

const BRANCH = "Gandhi Chowk";
const BATCHES = ["Morning", "Evening", "Sunday"];
const ORDERS = ["Roll number", "Name"];

const byRoll = (a, b) => a.roll - b.roll;
const byName = (a, b) => a.name.localeCompare(b.name) || byRoll(a, b);

export default function App() {
  const [batch, setBatch] = useState(BATCHES[0]);
  const [order, setOrder] = useState(ORDERS[0]);
  const [students, setStudents] = useState(null);
  const wanted = { branch: BRANCH, batch };

  useEffect(() => {
    let open = true;
    askRollCall(wanted).then((list) => {
      if (open) setStudents(list);
    });
    return () => {
      open = false;
    };
  }, [wanted]);

  function openBatch(name) {
    if (name === batch) return;
    setBatch(name);
    setStudents(null);
  }

  async function remove(roll) {
    await takeOff(roll);
    setStudents((list) => list && list.filter((student) => student.roll !== roll));
  }

  return (
    <>
      <header className="board">
        <p>Sharma Classes, {BRANCH}</p>
        <h1>Roll call</h1>
      </header>
      <main>
        <div className="choices">
          <Choice label="Batch" options={BATCHES} chosen={batch} onChoose={openBatch} />
          <Choice label="Order" options={ORDERS} chosen={order} onChoose={setOrder} />
        </div>
        {students === null ? (
          <p className="waiting">Asking the office…</p>
        ) : (
          <RollList students={[...students].sort(order === "Name" ? byName : byRoll)} onRemove={remove} />
        )}
      </main>
      <Meter />
    </>
  );
}
