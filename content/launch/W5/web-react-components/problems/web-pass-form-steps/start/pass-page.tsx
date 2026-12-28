import { useState } from "react";
import Tabs from "./tabs";

const help = [
  { key: "student", label: "Who can apply", content: <p>Any student with a college letter. Keep the letter and one photo ready.</p> },
  { key: "route", label: "Which stations", content: <p>The station near your home and the one near your college. No others.</p> },
  { key: "dates", label: "How long", content: <p>One month or three months. Ask again five days before the pass ends.</p> },
];
const steps = ["student", "route", "dates"];

export default function PassPage() {
  const [reading, setReading] = useState("route");
  const [step, setStep] = useState("student");
  const [name, setName] = useState("");
  const [why, setWhy] = useState("");

  // Every change of the step comes through here, and may be refused.
  function goTo(key: string) {
    if (key === "dates" && name.trim() === "") {
      setWhy("Write your name in step 1 first.");
      return;
    }
    setWhy("");
    setStep(key);
  }

  const form = [
    {
      key: "student",
      label: "1. Student",
      content: <label className="field">Full name <input autoComplete="off" value={name} onChange={(event) => setName(event.target.value)} /></label>,
    },
    {
      key: "route",
      label: "2. Route",
      content: (
        <div className="pair">
          <label className="field">From <input autoComplete="off" /></label>
          <label className="field">To <input autoComplete="off" /></label>
        </div>
      ),
    },
    {
      key: "dates",
      label: "3. Dates",
      content: <label className="field">Pass for <select><option>1 month</option><option>3 months</option></select></label>,
    },
  ];
  const isLast = step === "dates";

  return (
    <>
      <h1>Student railway pass</h1>
      <p className="intro">Travel to college at a lower fare. Read the help, then fill the three steps.</p>

      <section className="card">
        <h2>Help</h2>
        <Tabs label="Pass help" items={help} defaultValue="route" onChange={setReading} />
        <p className="reading" id="reading">You are reading: {help.find((part) => part.key === reading)?.label}</p>
      </section>

      <section className="card form">
        <h2>Your form</h2>
        <Tabs label="Form steps" items={form} value={step} onChange={goTo} />
        <div className="foot">
          <button className="next" type="button" onClick={() => goTo(isLast ? "student" : steps[steps.indexOf(step) + 1]!)}>
            {isLast ? "Back to step 1" : "Next step"}
          </button>
          <p className="why" id="why" role="status">{why}</p>
        </div>
      </section>
    </>
  );
}
