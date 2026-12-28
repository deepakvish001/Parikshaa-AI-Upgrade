At a station, two boards and a clerk keep asking the server the same things. **Write the two types and two functions in `enquiry.ts`.** The other files are fixed; read `server.ts` first.

- `Question`: the arguments of `runningStatus`. `Status`: what its promise gives. Work both out from `typeof runningStatus`; do not write the fields again.
- `statusLine(question, status)` gives `421 today: platform 3, 10 min late`. A `null` platform is `platform not given yet`; 0 minutes is `on time`.
- `remember(ask)` takes any function that gives a promise, and gives one with the same arguments and answer:
  - A question asked before gets the earlier answer, `0` too; the server is not asked again.
  - The same question twice **at the same moment** also asks once.
  - A failed answer is not kept: the next try asks again.

Two questions are the same when all their arguments are equal, in order. Arguments are texts and numbers.

In a type, `(...args: A) => Promise<R>` with `A extends readonly unknown[]` fits a function with any arguments: `A` is their list.

`rules.ts` holds calls your types must refuse, each under `@ts-expect-error`. Do not use `any` or `as` in `enquiry.ts`.

**Example.** When the page opens, both boards ask about 421 today and show the line above. Below stands `status 1, seats 0, notice 0`.
