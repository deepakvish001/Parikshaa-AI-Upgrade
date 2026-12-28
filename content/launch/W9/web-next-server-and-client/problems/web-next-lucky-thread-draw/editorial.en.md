## The idea

A client component is drawn twice: on the server for the HTML, then in the browser. Both drawings must be the same. Two kinds of value break this rule quietly:

- **Chance.** `drawThread()` in the start value of the state runs once on the server and once in the browser. That makes two numbers.
- **The place of the machine.** A date without a time zone is written in the zone of the computer that writes it. Servers mostly run on UTC, five and a half hours behind India.

The cure is the same for both: **decide once, on the server, or leave nothing to the machine**.

## Step by step

**1. Draw in the page.** It runs only on the server. Hand the result to the client component. The number travels with the HTML, so the browser begins with the very same one:

```tsx
await connection();
const firstThread = drawThread();
// …
<LuckyTicket firstThread={firstThread} shows={shows} />
```

**2. Do it for each visit.** This page asks for nothing that belongs to a visitor, so Next.js would draw it once, during the build, and everybody would get that one thread. `await connection()` waits for a real visit.

**3. Take it as the start value**: `useState(firstThread)`. `Draw again` may call `drawThread()` in the browser, because a click comes after the first drawing. Then nothing has to match any more.

**4. Name the zone**: `timeZone: "Asia/Kolkata"`. At work this belongs into every date that a server writes.

## Common mistakes

- **Drawing in an effect.** There is no error, but the server's HTML has an empty place, and the number jumps in later.
- **`connection()` forgotten.** With `next dev` the page is drawn for every visit, so all looks right. Only the built site shows everybody the same thread.
- **Only the number repaired.** `Dawn warping` then stands on `Saturday`, a whole day wrong. No error warns you here, because this server and this browser both use UTC.
- **`suppressHydrationWarning`.** React goes quiet and leaves the server's text, while the state in the browser holds another number.

[[code-tabs]]
