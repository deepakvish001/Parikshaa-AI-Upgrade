**Write `faults` and `breaks` in `contract.js`. Then mend `answers.js`.** They find where an API answer does not fit its shape, and where a change of the API would break an old app.

A **shape** says what JSON may look like:

- `{"type": "string"}`, also `integer` or `boolean`. An `enum` lists the only values allowed; without it any will do.
- `{"type": "array", "items": <shape>}`
- `{"type": "object", "properties": {"fare": <shape>}, "required": ["fare"]}`. A field not in `required` may be missing. Fields that the shape does not name are fine.

`null` fits no shape.

**`faults(shape, answer)`** lists each place that does not fit: `["answer.fare", "answer.stops[1].name"]`. A missing `required` field counts at its own place, the whole answer is `answer`.

**`breaks(before, after)`** gets `{"request": <shape>, "response": <shape>}` twice, and lists each place where an old app breaks: `["request.phone", "response.stops[].name"]`.

| Change | in `request` | in `response` |
|---|---|---|
| Another `type` | breaks | breaks |
| A field, new or old, comes into `required` | breaks | fine |
| A field leaves `required`, even if it is still there | fine | breaks |
| An `enum` loses a value | breaks | fine |
| An `enum` gets a value more | fine | breaks |

All else is fine. Any order, no repeats.

**`answers.js`**: two answers do not match `api.json`, which must stay as it is. `GET /self-check` uses your `faults` to show where.

`server.js` is ready and listens on `process.env.PORT`. You may use `express` and Node's own modules.
