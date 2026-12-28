import { makeGate } from "./gate";

// Nobody runs this file. It only holds what the types must allow and what they must refuse.
export function rules(): void {
  const gate = makeGate(4);

  // All three can be taken off the gate and called on their own.
  const enter: (this: void) => void = gate.enter;
  const leave: (this: void) => void = gate.leave;
  const status: (this: void) => string = gate.status;

  // @ts-expect-error one press is one person: enter takes no number
  gate.enter(2);
  // @ts-expect-error the status is a text, not a number
  const wrong: number = gate.status();
  // @ts-expect-error a gate must know how many places there are
  makeGate();

  console.log(enter, leave, status, wrong);
}
