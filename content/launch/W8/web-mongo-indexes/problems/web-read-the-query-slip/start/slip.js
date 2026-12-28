// One slip, as MongoDB gave it, in; what the shop wants to know, out.
export function read(explain) {
  const plan = explain.queryPlanner.winningPlan;

  return {
    way: plan.stage,
    index: null,
    looked: 0,
    given: 0,
    sortInMemory: false,
    verdict: "good",
  };
}
