export function read(explain) {
  const { winningPlan } = explain.queryPlanner;
  const { totalDocsExamined: looked, nReturned: given } = explain.executionStats;

  let stage = winningPlan.queryPlan ?? winningPlan;
  const sortInMemory = JSON.stringify(explain.queryPlanner).includes('"SORT"');
  while (stage.inputStage) {
    stage = stage.inputStage;
  }

  const whole = stage.stage === "COLLSCAN";
  return {
    way: whole ? "collection" : "index",
    index: whole ? null : (stage.indexName ?? "_id_"),
    looked,
    given,
    sortInMemory,
    verdict: looked > 10 * Math.max(given, 1) ? "wasteful" : "good",
  };
}
