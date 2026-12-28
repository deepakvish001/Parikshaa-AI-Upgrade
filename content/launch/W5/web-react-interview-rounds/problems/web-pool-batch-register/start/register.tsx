import { useRef, useState } from "react";
import type { FormEvent } from "react";
import { newSwimmer } from "./batches";
import type { Swimmer } from "./batches";
import SwimmerRow from "./swimmer-row";

export default function Register() {
  const [earlyList, setEarlyList] = useState<Swimmer[]>([]);
  const [earlyName, setEarlyName] = useState("");
  const [earlyAge, setEarlyAge] = useState("");
  const [earlyError, setEarlyError] = useState("");
  const earlyHeading = useRef<HTMLHeadingElement>(null);
  const earlyNameField = useRef<HTMLInputElement>(null);
  const earlyAgeField = useRef<HTMLInputElement>(null);

  const [eveningList, setEveningList] = useState<Swimmer[]>([]);
  const [eveningName, setEveningName] = useState("");
  const [eveningAge, setEveningAge] = useState("");
  const [eveningError, setEveningError] = useState("");
  const eveningHeading = useRef<HTMLHeadingElement>(null);
  const eveningNameField = useRef<HTMLInputElement>(null);
  const eveningAgeField = useRef<HTMLInputElement>(null);

  function addEarly(event: FormEvent) {
    event.preventDefault();
    if (earlyName.trim() === "") {
      setEarlyError("Write a name");
      earlyNameField.current?.focus();
      return;
    }
    if (!(Number(earlyAge) >= 18 && Number(earlyAge) <= 60)) {
      setEarlyError("Age must be 18 to 60");
      earlyAgeField.current?.focus();
      return;
    }
    setEarlyList([...earlyList, newSwimmer(earlyName.trim(), Number(earlyAge))]);
    setEarlyName("");
    setEarlyAge("");
    setEarlyError("");
    earlyNameField.current?.focus();
  }

  function takeOutEarly(id: number) {
    setEarlyList(earlyList.filter((swimmer) => swimmer.id !== id));
    earlyHeading.current?.focus();
  }

  function addEvening(event: FormEvent) {
    event.preventDefault();
    if (eveningName.trim() === "") {
      setEveningError("Write a name");
      eveningNameField.current?.focus();
      return;
    }
    if (!(Number(eveningAge) >= 18 && Number(eveningAge) <= 75)) {
      setEveningError("Age must be 18 to 75");
      eveningAgeField.current?.focus();
      return;
    }
    setEveningList([...eveningList, newSwimmer(eveningName.trim(), Number(eveningAge))]);
    setEveningName("");
    setEveningAge("");
    setEveningError("");
    eveningNameField.current?.focus();
  }

  function takeOutEvening(id: number) {
    setEveningList(eveningList.filter((swimmer) => swimmer.id !== id));
    eveningHeading.current?.focus();
  }

  const swimming = Math.min(earlyList.length, 3) + Math.min(eveningList.length, 3);
  const waiting = Math.max(earlyList.length - 3, 0) + Math.max(eveningList.length - 3, 0);

  return (
    <div className="register">
      <p className="whole" id="whole" aria-live="polite">Whole pool: {swimming} swimming, {waiting} waiting</p>
      <section className="batch" aria-labelledby="early-name">
        <h2 id="early-name" ref={earlyHeading} tabIndex={-1}>Early lap</h2>
        <p className="when">6 am, 18 to 60 years</p>
        <form onSubmit={addEarly} noValidate>
          <label>
            <span>Name <span className="sr">for Early lap</span></span>
            <input ref={earlyNameField} value={earlyName} onChange={(event) => setEarlyName(event.target.value)} />
          </label>
          <label>
            <span>Age <span className="sr">for Early lap</span></span>
            <input ref={earlyAgeField} inputMode="numeric" value={earlyAge} onChange={(event) => setEarlyAge(event.target.value)} />
          </label>
          <button type="submit" aria-label="Add to Early lap">Add</button>
        </form>
        <p className="error" id="early-error" role="alert">{earlyError}</p>
        <p className="count" id="early-count">{Math.min(earlyList.length, 3)} of 3 swimming, {Math.max(earlyList.length - 3, 0)} waiting</p>
        <ol className="in" id="early-in">
          {earlyList.slice(0, 3).map((swimmer) => <SwimmerRow key={swimmer.id} swimmer={swimmer} onTakeOut={() => takeOutEarly(swimmer.id)} />)}
        </ol>
        <ol className="wait" id="early-wait">
          {earlyList.slice(3).map((swimmer) => <SwimmerRow key={swimmer.id} swimmer={swimmer} onTakeOut={() => takeOutEarly(swimmer.id)} />)}
        </ol>
      </section>

      <section className="batch" aria-labelledby="evening-name">
        <h2 id="evening-name" ref={eveningHeading} tabIndex={-1}>Evening dip</h2>
        <p className="when">7 pm, 18 to 75 years</p>
        <form onSubmit={addEvening} noValidate>
          <label>
            <span>Name <span className="sr">for Evening dip</span></span>
            <input ref={eveningNameField} value={eveningName} onChange={(event) => setEveningName(event.target.value)} />
          </label>
          <label>
            <span>Age <span className="sr">for Evening dip</span></span>
            <input ref={eveningAgeField} inputMode="numeric" value={eveningAge} onChange={(event) => setEveningAge(event.target.value)} />
          </label>
          <button type="submit" aria-label="Add to Evening dip">Add</button>
        </form>
        <p className="error" id="evening-error" role="alert">{eveningError}</p>
        <p className="count" id="evening-count">{Math.min(eveningList.length, 3)} of 3 swimming, {Math.max(eveningList.length - 3, 0)} waiting</p>
        <ol className="in" id="evening-in">
          {eveningList.slice(0, 3).map((swimmer) => <SwimmerRow key={swimmer.id} swimmer={swimmer} onTakeOut={() => takeOutEvening(swimmer.id)} />)}
        </ol>
        <ol className="wait" id="evening-wait">
          {eveningList.slice(3).map((swimmer) => <SwimmerRow key={swimmer.id} swimmer={swimmer} onTakeOut={() => takeOutEvening(swimmer.id)} />)}
        </ol>
      </section>
    </div>
  );
}
