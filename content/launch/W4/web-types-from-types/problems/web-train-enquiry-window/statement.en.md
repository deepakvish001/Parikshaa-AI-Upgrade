Two station boards and a clerk keep asking the server the same things. **Write the two types and two functions in `enquiry.ts`.** The other files are fixed; read `server.ts` first.

- `Question`: the arguments of `runningStatus`. `Status`: what its promise gives. Work both out from `typeof runningStatus`.
- `statusLine(question, status)` gives `421 today: platform 3, 10 min late`. A `null` platform is `platform not given yet`; 0 minutes is `on time`.
- `remember(ask)` takes any function that gives a promise, and gives one with the same arguments and answer:
  - A question asked before gets the earlier answer, `0` too, without the server.
  - The same question twice **at the same moment** also asks once.
  - A failed answer is not kept: the next try asks again.

Two questions are the same when all their arguments are equal, in order. Arguments are texts, with commas and spaces too, or numbers.

In a type, `(...args: A) => Promise<R>` with `A extends readonly unknown[]` fits a function with any arguments: `A` is their list.

`rules.ts` holds calls your types must refuse, each under `@ts-expect-error`. Do not use `any` or `as` in `enquiry.ts`.

**Example.** At the start both boards ask about 421 today and show the line above. Below stands `status 1, seats 0, lost 0`. An answer takes 2 seconds; **Bring the answers** brings it at once.
