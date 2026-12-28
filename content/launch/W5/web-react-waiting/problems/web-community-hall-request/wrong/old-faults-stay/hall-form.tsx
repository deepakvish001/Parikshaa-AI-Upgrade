import { useActionState, useEffect, useRef } from "react";
import { useFormStatus } from "react-dom";
import { sendRequest, type Answer, type FieldName, type HallRequest } from "./server";

const fields: readonly { name: FieldName; label: string }[] = [
  { name: "name", label: "Your name" },
  { name: "phone", label: "Phone" },
  { name: "day", label: "Day in May" },
  { name: "guests", label: "Guests" },
];
const empty: HallRequest = { name: "", phone: "", day: "", guests: "" };

interface Result {
  written: HallRequest;
  answer: Answer | null;
}

async function send(before: Result, data: FormData): Promise<Result> {
  const text = (name: FieldName) => String(data.get(name));
  const written = { name: text("name"), phone: text("phone"), day: text("day"), guests: text("guests") };
  let answer = await sendRequest(written);
  if (answer.kind === "faults" && before.answer?.kind === "faults") {
    answer = { kind: "faults", faults: { ...before.answer.faults, ...answer.faults } };
  }
  // The form is reset to `written` after every answer.
  return { written: answer.kind === "receipt" ? empty : written, answer };
}

function SendButton() {
  const { pending } = useFormStatus();
  return <button type="submit" disabled={pending}>{pending ? "Sending…" : "Send the request"}</button>;
}

export default function HallForm() {
  const [{ written, answer }, action] = useActionState(send, { written: empty, answer: null });
  const form = useRef<HTMLFormElement>(null);
  const faults = answer?.kind === "faults" ? answer.faults : {};

  useEffect(() => {
    if (answer?.kind === "faults") form.current?.querySelector<HTMLInputElement>("[aria-invalid=true]")?.focus();
    if (answer?.kind === "clash") form.current?.querySelector<HTMLInputElement>("#day")?.focus();
  }, [answer]);

  return (
    <form action={action} ref={form}>
      {answer?.kind === "clash" && <p className="clash" role="alert">{answer.message}</p>}
      {fields.map(({ name, label }) => (
        <div className="field" key={name}>
          <label htmlFor={name}>{label}</label>
          <input
            id={name}
            name={name}
            autoComplete="off"
            defaultValue={written[name]}
            aria-invalid={faults[name] ? true : undefined}
            aria-describedby={faults[name] ? `${name}-fault` : undefined}
          />
          {faults[name] && <p className="fault" id={`${name}-fault`}>{faults[name]}</p>}
        </div>
      ))}
      <SendButton />
      {answer?.kind === "receipt" && <p className="receipt" role="status">Booked. Your receipt is {answer.number}.</p>}
    </form>
  );
}
