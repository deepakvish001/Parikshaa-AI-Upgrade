import { steps } from "./steps";
import StepField from "./step-field";

const names = [...steps.map((step) => step.title), "Review"];

export default function LicenceForm() {
  // Your code: which step is open, what is written so far, and where a button leads.
  const step = steps[0];

  return (
    <>
      <ol className="progress">
        {names.map((name) => <li key={name}>{name}</li>)}
      </ol>
      <form className="sheet" noValidate>
        <h2 tabIndex={-1}>{step.title}</h2>
        {step.fields.map((field) => (
          <StepField key={field.name} field={field} value="" error="" onValue={() => {}} />
        ))}
        <div className="actions">
          <button className="main">Next</button>
        </div>
      </form>
    </>
  );
}
