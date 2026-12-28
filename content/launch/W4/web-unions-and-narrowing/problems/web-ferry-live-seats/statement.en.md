The page asks a jetty for its free ferry seats, and the answer takes time. The state the page knows is only a list, so an empty list has to mean "still waiting", "no answer" and "no ferry today" all at once. **In `state.ts`, write the type `State` anew and repair `view` and `load`.** The other files are fixed.

Every `State` has `jetty` and a field `step`:

| `step` | More in the state | `message` of the card | `tone` |
|---|---|---|---|
| `waiting` | nothing | `Asking Kanak Ghat…` | `wait` |
| `failed` | nothing | `Rampur Ghat did not answer.` | `bad` |
| `done` | `ferries` | see below | `good` |

- Done, no ferry in the list: `No ferry from Sona Ghat today.`
- Done, else: `Seats left from Kanak Ghat: 17`, even when the sum is `0`, and one row for each ferry: `06:30, seats left 12`. Every other card has no rows.

**`load(jetty, show)`** calls `show` with the waiting state at once, then with the done or the failed one. `askJetty` in `server.ts` gives a promise that fails when nobody answers.

**The types must agree.** `proof.ts` holds three senseless states that your type has to refuse. Submit does not pass while there is a type error. Write no `any`, no `as` and no `@ts-` comment.

**Example.** Choose `Rampur Ghat`: after a moment the card says `Rampur Ghat did not answer.`
