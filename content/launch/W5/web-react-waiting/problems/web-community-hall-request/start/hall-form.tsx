import { useState } from "react";
import { sendRequest, type FieldName } from "./server";

const fields: readonly { name: FieldName; label: string }[] = [
  { name: "name", label: "Your name" },
  { name: "phone", label: "Phone" },
  { name: "day", label: "Day in May" },
  { name: "guests", label: "Guests" },
];

export default function HallForm() {
  const [receipt, setReceipt] = useState("");

  async function send(data: FormData) {
    const answer = await sendRequest({
      name: String(data.get("name")),
      phone: String(data.get("phone")),
      day: String(data.get("day")),
      guests: String(data.get("guests")),
    });
    // The other two kinds of answer are lost, and so is what the user wrote.
    if (answer.kind === "receipt") setReceipt(answer.number);
  }

  return (
    <form action={send}>
      {fields.map(({ name, label }) => (
        <div className="field" key={name}>
          <label htmlFor={name}>{label}</label>
          <input id={name} name={name} autoComplete="off" />
        </div>
      ))}
      <button type="submit">Send the request</button>
      {receipt && <p className="receipt" role="status">Booked. Your receipt is {receipt}.</p>}
    </form>
  );
}
