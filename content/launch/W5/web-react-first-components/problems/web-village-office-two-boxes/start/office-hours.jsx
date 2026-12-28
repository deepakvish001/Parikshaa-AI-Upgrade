import { useState } from "react";

// Given. You need not read it.
export default function OfficeHours() {
  const [saturday, setSaturday] = useState(false);
  return (
    <>
      <p className="hours">
        {saturday ? "Saturday" : "Monday to Friday"} <strong>{saturday ? "10 am to 1 pm" : "10 am to 5 pm"}</strong>
      </p>
      <button type="button" onClick={() => setSaturday(!saturday)}>
        {saturday ? "Show other days" : "Show Saturday"}
      </button>
    </>
  );
}
