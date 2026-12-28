import type { Can, CanAction } from "./can";

/** Gives the can as it is after the action. */
export function nextCan(can: Can, action: CanAction): Can {
  // Look at action.type, and return the next can.
  return can;
}
