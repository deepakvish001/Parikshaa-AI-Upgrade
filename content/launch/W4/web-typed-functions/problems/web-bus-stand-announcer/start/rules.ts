// Nothing here runs on the page. These lines only ask the compiler about your types.
import { announcer, type Announce } from "./announcer";

export function ask(): string[] {
  const announce: Announce = announcer("Gate 9");

  // @ts-expect-error A list is one thing, not many names: it has to be spread with three dots.
  announce(["Pune", "Satara"]);

  // @ts-expect-error A route is a name, not a number.
  announce("Pune", 12);

  // @ts-expect-error announcer gives a function. The line comes only when that function is called.
  const line: string = announcer("Gate 9");

  // @ts-expect-error A line is a text, not a number.
  const count: number = announce("Pune");

  return [announce(), announce("Pune"), announce("Pune", "Satara", "Sangli", "Nashik"), line, String(count)];
}
