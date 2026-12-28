import { useState } from "react";

// The error for each field, or "" when its value is right. In the order of the page.
const rules = {
  person: (text) => (text.trim() === "" ? "Write your name" : ""),
  phone: (text) => (/^\d{10}$/.test(text) ? "" : "Write 10 digits"),
  batch: (text) => (text === "" ? "Choose a batch" : ""),
};

export default function WorkshopForm() {
  const [values, setValues] = useState({ person: "", phone: "", batch: "" });
  const [left, setLeft] = useState({});
  const [result, setResult] = useState("");

  const errorOf = (field) => (left[field] ? rules[field](values[field]) : "");

  function join(event) {
    event.preventDefault();
    setLeft({ person: true, phone: true, batch: true });
    const form = event.currentTarget;
    const wrong = Object.keys(rules).filter((field) => rules[field](values[field]) !== "");
    wrong.forEach((field) => form.elements[field].focus());
    setResult(wrong.length > 0 ? "" : `${values.person.trim()}, you are in the ${values.batch} batch`);
  }

  // What the three fields have in common.
  const tie = (field) => ({
    name: field,
    value: values[field],
    onChange: (event) => setValues({ ...values, [field]: event.target.value }),
    onBlur: () => setLeft((before) => ({ ...before, [field]: true })),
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
