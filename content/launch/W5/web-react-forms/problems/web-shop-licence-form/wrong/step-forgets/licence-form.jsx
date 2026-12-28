import { useRef, useState } from "react";
import { flushSync } from "react-dom";
import { steps } from "./steps";
import StepField from "./step-field";

const names = [...steps.map((step) => step.title), "Review"];
const REVIEW = steps.length;
const SENT = REVIEW + 1;
const noValues = Object.fromEntries(steps.flatMap((step) => step.fields).map((field) => [field.name, ""]));

// The fields of one step, with what is written in them.
function StepForm({ step, tried, heading, onTried, onDone, children }) {
  const [own, setOwn] = useState(noValues);

  function next(event) {
    event.preventDefault();
    const wrong = step.fields.find((field) => field.problem(own[field.name]));
    if (wrong) {
      onTried();
      event.currentTarget.elements[wrong.name].focus();
    } else onDone(Object.fromEntries(step.fields.map((field) => [field.name, own[field.name]])));
  }

  return (
    <form className="sheet" noValidate onSubmit={next}>
      <h2 tabIndex={-1} ref={heading}>{step.title}</h2>
      {step.fields.map((field) => (
        <StepField
          key={field.name}
          field={field}
          value={own[field.name]}
          error={tried ? field.problem(own[field.name]) : ""}
          onValue={(text) => setOwn({ ...own, [field.name]: text })}
        />
      ))}
      {children}
    </form>
  );
}

export default function LicenceForm() {
  const [values, setValues] = useState(noValues);
  // `tried`: Next was pressed in this step. `reviewed`: the review was open once, so Next leads back to it.
  const [at, setAt] = useState({ place: 0, tried: false, reviewed: false });
  const heading = useRef(null);
  const step = steps[at.place];

  function go(place) {
    // The new heading has to be on the page before it can be focused.
    flushSync(() => setAt({ place, tried: false, reviewed: at.reviewed || place === REVIEW }));
    heading.current.focus();
  }

  function done(written) {
    setValues({ ...values, ...written });
    go(at.reviewed ? REVIEW : at.place + 1);
  }

  if (at.place === SENT) {
    return (
      <div className="sheet">
        <h2 tabIndex={-1} ref={heading}>Form sent</h2>
        <p id="receipt">{values.shop} ({values.trade}), PIN code {values.pin}. We will write to {values.owner}.</p>
      </div>
    );
  }

  return (
    <>
      <ol className="progress">
        {names.map((name, i) => <li key={name} aria-current={i === at.place ? "step" : undefined}>{name}</li>)}
      </ol>
      {step ? (
        <StepForm key={at.place} step={step} tried={at.tried} heading={heading} onTried={() => setAt({ ...at, tried: true })} onDone={done}>
          <div className="actions">
            <button className="main">Next</button>
            {at.place > 0 && !at.reviewed && <button type="button" onClick={() => go(at.place - 1)}>Back</button>}
          </div>
        </StepForm>
      ) : (
        <div className="sheet">
          <h2 tabIndex={-1} ref={heading}>Review</h2>
          {steps.map((part, i) => (
            <div className="part" key={part.title}>
              <dl>
                {part.fields.map((field) => (
                  <div key={field.name}>
                    <dt>{field.label}</dt>
                    <dd>{values[field.name]}</dd>
                  </div>
                ))}
              </dl>
              <button type="button" onClick={() => go(i)}>Change {part.title.toLowerCase()}</button>
            </div>
          ))}
          <div className="actions">
            <button type="button" className="main" onClick={() => go(SENT)}>Send the form</button>
          </div>
        </div>
      )}
    </>
  );
}
