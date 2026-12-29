**Finish `slip.js`**: `read(explain)` takes the report MongoDB gives for a query, from `explain("executionStats")`, and says how the query was answered:

```json
{"way": "collection", "index": null, "looked": 640, "given": 12, "sortInMemory": true, "verdict": "wasteful"}
```

That is `board.json`. `slips.js` is ready: `node slips.js board.json phone.json` prints a line for each.

**The plan** that was used is `queryPlanner.winningPlan`. In a slip with `explainVersion` `"2"` it is one step further in, at `winningPlan.queryPlan`. A plan is a chain of stages: work goes from the last one up, and each stage names the one below it as `inputStage`. Plans under `rejectedPlans` were never used.

| Field | |
|---|---|
| `way` | `"collection"` if the last stage is `COLLSCAN`, else `"index"` (`IXSCAN`, `EXPRESS_IXSCAN`, `IDHACK`) |
| `index` | the last stage's `indexName`. `IDHACK` has none: say `"_id_"`. For a collection: `null` |
| `looked`, `given` | `totalDocsExamined` and `nReturned` of `executionStats` |
| `sortInMemory` | `true` if any stage of the chain is `SORT` |
| `verdict` | `"wasteful"` if it looked at more than 10 documents for each one given, else `"good"`. If it gave none, count that as one given |
