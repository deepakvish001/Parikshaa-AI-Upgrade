/** The three ways into the ground. */
export type Gate = "North" | "South" | "River";

/** What every pass has. */
export interface Pass {
  name: string;
  gate: Gate;
}

/** For someone who works at the ground. */
export interface StaffPass {
  name: string;
  gate: Gate;
  duty: string;
}

/** For someone who writes about the match. */
export interface PressPass {
  name: string;
  gate: Gate;
  paper: string;
}

/** For one person who does both. */
export type BothPass = StaffPass & PressPass;

/** The front of any pass. */
export function front(pass: Pass): string {
  return `${pass.name}, ${pass.gate} gate`;
}

/** The back of a pass for both. */
export function back(pass: BothPass): string {
  return `Duty: ${pass.duty}, paper: ${pass.paper}`;
}

/** Makes one pass out of the two that a person holds. */
export function join(staff: StaffPass, press: PressPass): BothPass {
  // The later one wins where both have a field, so the gate is the staff gate.
  return { ...press, ...staff };
}
