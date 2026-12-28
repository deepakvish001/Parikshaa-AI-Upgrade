// Nothing here is used by the page. TypeScript reads this file: what must fit, and what must be refused.
import { check, rentalCheckers, type Checkers, type Problems } from "./checkers";
import type { RentalForm, ReturnForm } from "./forms";
import { returnCheckers } from "./return";

export function rules(form: RentalForm): void {
  const problems: Problems<RentalForm> = check(form, rentalCheckers);
  const name: string | undefined = problems.name;
  const none: Problems<ReturnForm> = {};
  console.log(name, none);

  // @ts-expect-error there is no checker for the field `after`
  const missing: Checkers<ReturnForm> = { bill: () => null, before: () => null };
  // @ts-expect-error `before` holds a number or null, not a text
  const otherType: Checkers<ReturnForm> = { bill: () => null, before: (value: string) => value, after: () => null };
  // @ts-expect-error `bill` is a text, so it has no toFixed
  const loose: Checkers<ReturnForm> = { bill: (value) => value.toFixed(0), before: () => null, after: () => null };
  // @ts-expect-error the form has no field `helmets`
  const wrongForm: Checkers<ReturnForm> = { bill: (value, all) => all.helmets, before: () => null, after: () => null };
  // @ts-expect-error a checker gives a text or null, not true or false
  const yesNo: Checkers<ReturnForm> = { bill: (value) => value === "", before: () => null, after: () => null };
  // @ts-expect-error these checkers belong to the other form
  check(form, returnCheckers);
  // @ts-expect-error the form has no field `colour`
  console.log(problems.colour);
  // @ts-expect-error there may be no problem with the age
  console.log(problems.age.length);
  console.log(missing, otherType, loose, wrongForm, yesNo);
}
