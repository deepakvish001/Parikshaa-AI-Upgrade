import type { Checkers } from "./checkers";
import type { ReturnForm } from "./forms";

// Written by the evening clerk, who started from the bottom of the form.
export const returnCheckers: Checkers<ReturnForm> = {
  after: (value, all) => {
    if (value === null) return "Write the kilometres at the end.";
    return all.before !== null && value < all.before ? "The end cannot be less than the start." : null;
  },
  before: (value) => (value === null ? "Write the kilometres at the start." : null),
  bill: (value) => (value.trim() === "" ? "Write the bill number." : null),
};
