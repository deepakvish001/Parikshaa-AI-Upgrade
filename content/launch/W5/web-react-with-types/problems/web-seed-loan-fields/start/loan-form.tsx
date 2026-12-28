import { useRef, useState, type SubmitEvent } from "react";
import Field from "./field";

const perAcre = 20_000;

export default function LoanForm() {
  const [name, setName] = useState("");
  const [nameNote, setNameNote] = useState("As in your bank passbook.");
  const [land, setLand] = useState("");
  const [loan, setLoan] = useState("");
  const [answer, setAnswer] = useState("");
  const landField = useRef<HTMLInputElement>(null);
  const loanField = useRef<HTMLInputElement>(null);

  function check(event: SubmitEvent<HTMLFormElement>) {
    event.preventDefault();
    const most = (Number(land) || 0) * perAcre;
    const asked = Number(loan) || 0;
    if (most <= 0) {
      setAnswer("Write your land first.");
      landField.current?.focus();
    } else if (asked <= 0 || asked > most) {
      setAnswer(`The loan can be up to ₹${most.toLocaleString("en-IN")}.`);
      loanField.current?.focus();
    } else {
      setAnswer("Ready to send.");
    }
  }

  return (
    <>
      <h1>Seed loan</h1>
      <p className="intro">From the Rampur farmers' society, before the sowing begins.</p>
      <form className="form" noValidate onSubmit={check}>
        <div>
          <Field
            label="Farmer's name"
            required
            maxLength={30}
            autoComplete="off"
            aria-describedby="name-note"
            value={name}
            onChange={(event) => setName(event.target.value)}
            onBlur={() => setNameNote(name.trim() === "" ? "Write your name." : "As in your bank passbook.")}
          />
          <p className="note" id="name-note">{nameNote}</p>
        </div>
        <Field label="Village" value="Rampur" disabled />
        <Field
          label="Land"
          unit="ac"
          unitName="in acres"
          id="land"
          className="number"
          inputMode="decimal"
          autoComplete="off"
          ref={landField}
          value={land}
          onChange={(event) => setLand(event.target.value)}
        />
        <div>
          <Field
            label="Loan"
            unit="₹"
            unitName="in rupees"
            className="number"
            inputMode="numeric"
            maxLength={6}
            autoComplete="off"
            aria-describedby="loan-note"
            ref={loanField}
            value={loan}
            onChange={(event) => setLoan(event.target.value)}
          />
          <p className="note" id="loan-note">Up to ₹20,000 for each acre.</p>
        </div>
        <div className="foot">
          <button type="submit">Check the form</button>
          <p id="answer" role="status">{answer}</p>
        </div>
      </form>
    </>
  );
}
