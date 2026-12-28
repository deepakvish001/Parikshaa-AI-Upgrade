// Nothing here is used by the page. TypeScript reads this file: what must fit, and what must be refused.
import { fill, type Blanks } from "./sms";

export function rules(): void {
  const subject: Blanks<"Test in {subject} on {day}"> = "subject";
  const day: Blanks<"Test in {subject} on {day}"> = "day";
  const touching: Blanks<"{first}{second}"> = "second";
  fill("Test in {subject} on {day}", { day: "Friday", subject: "Maths" });
  fill("{name}, call {name}'s home", { name: "Farhan" });
  fill("No class today", {});
  console.log(subject, day, touching);

  // @ts-expect-error the value for {day} is missing
  fill("Test in {subject} on {day}", { subject: "Maths" });
  // @ts-expect-error {day} is misspelt
  fill("Test in {subject} on {day}", { subject: "Maths", dya: "Friday" });
  // @ts-expect-error this template has no {room}
  fill("Test on {day}", { day: "Friday", room: "Room 2" });
  // @ts-expect-error a value is a text, not a number
  fill("Test on {day}", { day: 5 });
  // @ts-expect-error `Test on ` is not a blank
  const words: Blanks<"Test on {day}"> = "Test on ";
  // @ts-expect-error the marks are not part of the name
  const marks: Blanks<"Test on {day}"> = "{day}";
  // @ts-expect-error a template with no blanks has no names at all
  const none: Blanks<"No class today"> = "day";
  console.log(words, marks, none);
}
