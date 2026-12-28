import { useState } from "react";

// The error for each field, or "" when its value is right. In the order of the page.
const rules = {
  person: (text) => (text.trim() === "" ? "Write your name" : ""),
  phone: (text) => (/^\d{10}$/.test(text) ? "" : "Write 10 digits"),
  batch: (text) => (text === "" ? "Choose a batch" : ""),
};

export default function WorkshopForm() {
  const [values, setValues] = useState({ person: "", phone: "", batch: "" });
  const [errors, setErrors] = useState({});
  const [result, setResult] = useState("");

  const errorOf = (field) => errors[field] ?? "";

  function join(event) {
    event.preventDefault();
    setErrors(Object.fromEntries(Object.keys(rules).map((field) => [field, rules[field](values[field])])));
    const wrong = Object.keys(rules).find((field) => rules[field](values[field]) !== "");
    if (wrong) event.currentTarget.elements[wrong].focus();
    setResult(wrong ? "" : `${values.person.trim()}, you are in the ${values.batch} batch`);
  }

  // What the three fields have in common.
  const tie = (field) => ({
    name: field,
    value: values[field],
    onChange: (event) => setValues({ ...values, [field]: event.target.value }),
    onBlur: () => setErrors((before) => ({ ...before, [field]: rules[field](values[field]) })),
    "aria-invalid": errorOf(field) !== "",
    "aria-describedby": `${field}-error`,
  });

  return (
    <form className="signup" noValidate onSubmit={join}>
      <div className="field">
        <label htmlFor="person">Full name</label>
        <input id="person" type="text" autoComplete="off" {...tie("person")} />
        <p className="error" id="person-error">{errorOf("person")}</p>
      </div>
      <div className="field">
        <label htmlFor="phone">Phone</label>
        <input id="phone" type="tel" autoComplete="off" {...tie("phone")} />
        <p className="error" id="phone-error">{errorOf("phone")}</p>
      </div>
      <div className="field">
        <label htmlFor="batch">Batch</label>
        <select id="batch" {...tie("batch")}>
          <option value="">Pick one</option>
          <option>Morning</option>
          <option>Evening</option>
        </select>
        <p className="error" id="batch-error">{errorOf("batch")}</p>
      </div>
      <button>Join the workshop</button>
      <p className="result" id="result" role="status">{result}</p>
    </form>
  );
}
