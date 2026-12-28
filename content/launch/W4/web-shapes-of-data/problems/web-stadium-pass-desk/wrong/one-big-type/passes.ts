export type Gate = "North" | "South" | "River";

export interface Pass {
  name: string;
  gate: Gate;
  duty?: string;
  paper?: string;
}

export type StaffPass = Pass;
export type PressPass = Pass;
export type BothPass = Pass;

export function front(pass: Pass): string {
  return `${pass.name}, ${pass.gate} gate`;
}

export function back(pass: BothPass): string {
  return `Duty: ${pass.duty}, paper: ${pass.paper}`;
}

export function join(staff: StaffPass, press: PressPass): BothPass {
  return { ...press, ...staff };
}
