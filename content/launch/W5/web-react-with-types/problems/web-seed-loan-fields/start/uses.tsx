// These fields are never drawn: this file tests the type of your props.
// Under a note `@ts-expect-error` TypeScript must find an error. If your type allows such a use,
// there is no error to find, and you read here: Unused '@ts-expect-error' directive.
import { createRef } from "react";
import Field from "./field";

const field = createRef<HTMLInputElement>();
const keep = (text: string) => text.trim();

export const right = [
  <Field label="Village" />,
  <Field label="Land" unit="ac" unitName="in acres" />,
  <Field label="Phone" type="tel" inputMode="numeric" maxLength={10} required disabled />,
  <Field label="Bank" id="bank" className="wide" aria-describedby="bank-note" ref={field} onBlur={() => keep("")} />,
  <Field label="Crop" onChange={(event) => keep(event.target.value)} />,
];

export const refused = [
  // @ts-expect-error A sign without its words.
  <Field label="Land" unit="ac" />,
  // @ts-expect-error Words without their sign.
  <Field label="Land" unitName="in acres" />,
  // @ts-expect-error The label is missing.
  <Field unit="ac" unitName="in acres" />,
  // @ts-expect-error An input has no `maxLenght`.
  <Field label="Phone" maxLenght={10} />,
  // @ts-expect-error `maxLength` takes a number.
  <Field label="Phone" maxLength="ten" />,
  // @ts-expect-error The event is known, so `valeu` is found.
  <Field label="Crop" onChange={(event) => keep(event.target.valeu)} />,
];
