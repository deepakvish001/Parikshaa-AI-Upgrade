// These lines are never drawn: this file tests the type of a result, through `BillLine`.
// Under a note `@ts-expect-error` TypeScript must find an error. If your type allows such a use,
// there is no error to find, and you read here: Unused '@ts-expect-error' directive.
import { BillLine } from "./meter-form";

export const right = [
  <BillLine result={{ kind: "bill", units: 37, amount: 198 }} />,
  <BillLine result={{ kind: "bill", units: 0, amount: 50 }} />,
  <BillLine result={{ kind: "refused", why: "Write the reading in digits." }} />,
];

export const refused = [
  // @ts-expect-error A bill has an amount.
  <BillLine result={{ kind: "bill", units: 37 }} />,
  // @ts-expect-error A refusal says why.
  <BillLine result={{ kind: "refused" }} />,
  // @ts-expect-error A refusal has no units.
  <BillLine result={{ kind: "refused", why: "Write the reading in digits.", units: 37 }} />,
  // @ts-expect-error There is no third kind.
  <BillLine result={{ kind: "later", why: "Come tomorrow." }} />,
  // @ts-expect-error The units are a number, not a text.
  <BillLine result={{ kind: "bill", units: "37", amount: 198 }} />,
];
