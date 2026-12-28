import { memo, useRef, useState } from "react";
import type { FormEvent } from "react";
import { newSwimmer } from "./batches";
import type { Batch, Swimmer } from "./batches";
import SwimmerRow from "./swimmer-row";

interface Props {
  batch: Batch;
  list: Swimmer[];
  onAdd: (batchId: string, swimmer: Swimmer, full: boolean) => void;
  onTakeOut: (batchId: string, id: number, waits: boolean) => void;
}

function BatchCard({ batch, list, onAdd, onTakeOut }: Props) {
  const [name, setName] = useState("");
  const [age, setAge] = useState("");
  const [error, setError] = useState("");
  const heading = useRef<HTMLHeadingElement>(null);
  const nameField = useRef<HTMLInputElement>(null);
  const ageField = useRef<HTMLInputElement>(null);

  const swimming = list.slice(0, batch.limit);
  const waiting = list.slice(batch.limit);

  function add(event: FormEvent) {
    event.preventDefault();
    const years = Number(age);
    if (name.trim() === "") {
      setError("Write a name");
      nameField.current?.focus();
    } else if (!(years >= batch.fromAge && years <= batch.toAge)) {
      setError(`Age must be ${batch.fromAge} to ${batch.toAge}`);
      ageField.current?.focus();
    } else {
      onAdd(batch.id, newSwimmer(name.trim(), years), list.length >= batch.limit);
      setName("");
      setAge("");
      setError("");
      nameField.current?.focus();
    }
  }

  function takeOut(id: number) {
    onTakeOut(batch.id, id, waiting.some((swimmer) => swimmer.id === id));
    heading.current?.focus();
  }

  const row = (swimmer: Swimmer) => <SwimmerRow key={swimmer.id} swimmer={swimmer} onTakeOut={() => takeOut(swimmer.id)} />;

  return (
    <section className="batch" aria-labelledby={`${batch.id}-name`}>
      <h2 id={`${batch.id}-name`} ref={heading} tabIndex={-1}>{batch.name}</h2>
      <p className="when">{batch.time}, {batch.fromAge} to {batch.toAge} years</p>
      <form onSubmit={add} noValidate>
        <label>
          <span>Name <span className="sr">for {batch.name}</span></span>
          <input ref={nameField} value={name} onChange={(event) => setName(event.target.value)} />
        </label>
        <label>
          <span>Age <span className="sr">for {batch.name}</span></span>
          <input ref={ageField} inputMode="numeric" value={age} onChange={(event) => setAge(event.target.value)} />
        </label>
        <button type="submit" aria-label={`Add to ${batch.name}`}>Add</button>
      </form>
      <p className="error" id={`${batch.id}-error`} role="alert">{error}</p>
      <p className="count" id={`${batch.id}-count`}>{swimming.length} of {batch.limit} swimming, {waiting.length} waiting</p>
      <ol className="in" id={`${batch.id}-in`}>{swimming.map(row)}</ol>
      <ol className="wait" id={`${batch.id}-wait`}>{waiting.map(row)}</ol>
    </section>
  );
}

// Work in one batch leaves the other cards, and their swimmers, as they are.
export default memo(BatchCard);
