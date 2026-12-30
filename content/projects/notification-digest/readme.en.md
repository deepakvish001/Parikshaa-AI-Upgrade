The app of a hostel sends messages to students. What is urgent goes at once. The rest waits for one digest a day.

The server is written. It calls `{{main}}` for every request, and `tick` when it has started and each time the clock has moved. **You change `{{main}}` and nothing else.**

## What it must do

| Request | Answer, always `200` |
|---|---|
| `PUT /people/:name` with `hour`, `quiet`, `off` | `person` and the same three |
| `POST /events` with `id`, `person`, `kind`, `text`, `urgent` | `state`: `"sent"`, `"waiting"`, `"off"` or `"seen"` |

`GET /sent/:name` is written: `sent` is the messages that reached a person, each a list of lines.

## Rules

1. `hour` is 0 to 23. `quiet` is `null`, or `from` and `to`, two different hours. `off` is a list of kinds. Who chose nothing has `hour` 20, no quiet hours and nothing off. All hours are India's: UTC and 5 hours 30 minutes.
2. An urgent event goes at once, alone, as one line: its `text`.
3. Any other event waits for the next time it is `hour` o'clock. One that comes at that very moment waits for the next day. What waits for the same moment is one message, however far the clock jumps.
4. In a digest each `kind` has one line, in the order the kinds first came: the `text` if there is one event, else `"parcel: 5 new"`.
5. Nothing goes in quiet hours. `from` is quiet, `to` is not, and `from` 22 to 6 goes over midnight. What would go then goes at `to`.
6. An event of a kind that is `off` is not kept, urgent or not: `"off"`.
7. A new choice also holds for what still waits, as if it came at this moment. A kind turned off no longer goes.
8. An `id` you have already taken is `"seen"`, whatever else holds, also in the same moment.
9. A message that did not get through is `"waiting"`. Try it at every `tick` until it does. It does not hold up the others.
10. Every message reaches the phone exactly once, also after a restart.

## What you are given

| Call | What it does |
|---|---|
| `{{now}}` | The time in milliseconds. It stands still until the checks move it |
| `{{send}}` | Delivers a message. It takes a moment, and may throw: the message was not delivered, or it was and the answer got lost. A `key` it has delivered is not delivered again |
| `{{run}}`, `{{all}}` | One statement that writes, one query. The file outlives a restart |
| `{{whole}}` | All the writes in it, or none |
