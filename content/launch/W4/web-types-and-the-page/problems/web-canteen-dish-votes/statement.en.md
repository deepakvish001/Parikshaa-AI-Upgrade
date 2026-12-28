The canteen lets everyone vote for Friday's dish. Every dish is one button with a picture, a name and a count in it. A click on the picture fails today. **Finish the function `listen` in `votes.ts`**; the other files are fixed.

A button has the class `dish`, and its `value` is the dish's name. `press` in `poll.ts` takes that name, counts the vote and gives back the new `Poll`: `mine`, the dish chosen now or `null`, and `counts` for every dish.

After every press the page shows that poll:

- the `.count` of **every** dish;
- `aria-pressed` is `true` on the button of the chosen dish and `false` on the others;
- `#said` says `Your vote: Masala dosa`, or `No vote yet.` when nothing is chosen.

A press on another dish moves the vote, and a press on the same dish takes it back.

A press counts wherever it lands: on the picture, the name, the count or the space between, and with Enter or Space.

**The types must agree.** Submit does not pass while there is a type error. Do not silence it: no `any`, no `as`, no `@ts-` comment, and no `!` after a value.

**Example.** A click on the picture of Masala dosa turns its `24` into `25`, and `#said` says `Your vote: Masala dosa`.
