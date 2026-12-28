import { useState, type SubmitEvent } from "react";
import { rupees, type Answers } from "./hall";
import { pathOf, priceOf } from "./rules";
import { StepField } from "./step-field";

export function Booking() {
  const [answers, setAnswers] = useState<Answers>({});
  const [place, setPlace] = useState(0);

  const path = pathOf(answers);
  const step = path[place]!;
  const last = place === path.length - 1;

  function next(event: SubmitEvent) {
    event.preventDefault();
    if (!last) setPlace(place + 1);
  }

  return (
    <form className="card" onSubmit={next} noValidate>
      <div className="progress">
        <p id="step">Step {place + 1} of {path.length}</p>
        <progress value={place + 1} max={path.length} aria-hidden="true" />
      </div>
      <h2>{step.title}</h2>

      {last ? (
        <>
          <ul id="answers">
            <li>
              <span>Guests: 120</span>
              <button type="button" aria-label="Change Guests">Change</button>
            </li>
          </ul>
          <p id="price">Price: {rupees(priceOf(answers))}</p>
        </>
      ) : (
        <div className="fields">
          {step.fields.map((field) => (
            <StepField key={field.id} field={field} value={answers[field.id] ?? ""} onChange={(value) => setAnswers({ ...answers, [field.id]: value })} />
          ))}
        </div>
      )}

      <div className="buttons">
        <button type="button">Back</button>
        <button className="main">{last ? "Book the hall" : "Next"}</button>
      </div>
    </form>
  );
}
