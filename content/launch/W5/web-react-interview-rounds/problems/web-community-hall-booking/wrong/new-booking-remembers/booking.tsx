import { useEffect, useRef, useState, type SubmitEvent } from "react";
import { rupees, type Answers } from "./hall";
import { pathOf, priceOf, wrongIn } from "./rules";
import { StepField } from "./step-field";

const FIRST = "event";
const LAST = "look";
const BOOKED = "booked";

export function Booking() {
  const [answers, setAnswers] = useState<Answers>({});
  const [at, setAt] = useState(FIRST);
  const [errors, setErrors] = useState<readonly string[]>([]);
  // Set by Change: Next then looks for what is still open, not for the step after this one.
  const [changing, setChanging] = useState(false);

  const heading = useRef<HTMLHeadingElement>(null);
  const moved = useRef(false);
  useEffect(() => {
    if (moved.current) heading.current?.focus();
  }, [at]);

  function go(to: string) {
    moved.current = true;
    setAt(to);
    setErrors([]);
    if (to === LAST) setChanging(false);
  }

  if (at === BOOKED) {
    const newBooking = () => {
      const used = pathOf(answers).flatMap((step) => step.fields).map((field) => field.id);
      setAnswers(Object.fromEntries(Object.entries(answers).filter(([id]) => !used.includes(id))));
      go(FIRST);
    };
    return (
      <section className="card">
        <h2 ref={heading} tabIndex={-1}>Booked</h2>
        <p id="slip">{answers["event"]}, {answers["day"]}, {answers["time"]}: {rupees(priceOf(answers))}</p>
        <div className="buttons">
          <button type="button" className="main" onClick={newBooking}>New booking</button>
        </div>
      </section>
    );
  }

  const path = pathOf(answers);
  const place = path.findIndex((step) => step.id === at);
  const step = path[place]!;

  function answer(id: string, value: string) {
    setAnswers({ ...answers, [id]: value });
    setErrors(errors.filter((wrong) => wrong !== id));
  }

  function next(event: SubmitEvent) {
    event.preventDefault();
    if (at === LAST) return go(BOOKED);

    const wrong = wrongIn(step, answers);
    if (wrong[0]) {
      setErrors(wrong.map((field) => field.id));
      document.getElementById(wrong[0].id)?.focus();
      return;
    }
    const open = path.find((other) => wrongIn(other, answers).length > 0);
    go(changing ? (open?.id ?? LAST) : path[place + 1]!.id);
  }

  function change(stepId: string) {
    setChanging(true);
    go(stepId);
  }

  return (
    <form className="card" onSubmit={next} noValidate>
      <div className="progress">
        <p id="step">Step {place + 1} of {path.length}</p>
        <progress value={place + 1} max={path.length} aria-hidden="true" />
      </div>
      <h2 ref={heading} tabIndex={-1}>{step.title}</h2>

      {at === LAST ? (
        <>
          <ul id="answers">
            {path.flatMap(({ id, fields }) =>
              fields.map((field) => (
                <li key={field.id}>
                  <span>{field.label}: {answers[field.id]}</span>
                  <button type="button" aria-label={`Change ${field.label}`} onClick={() => change(id)}>Change</button>
                </li>
              )),
            )}
          </ul>
          <p id="price">Price: {rupees(priceOf(answers))}</p>
        </>
      ) : (
        <div className="fields">
          {step.fields.map((field) => (
            <StepField
              key={field.id}
              field={field}
              value={answers[field.id] ?? ""}
              error={errors.includes(field.id) ? field.error : undefined}
              onChange={(value) => answer(field.id, value)}
            />
          ))}
        </div>
      )}

      <div className="buttons">
        {place > 0 && <button type="button" onClick={() => go(path[place - 1]!.id)}>Back</button>}
        <button className="main">{at === LAST ? "Book the hall" : "Next"}</button>
      </div>
    </form>
  );
}
