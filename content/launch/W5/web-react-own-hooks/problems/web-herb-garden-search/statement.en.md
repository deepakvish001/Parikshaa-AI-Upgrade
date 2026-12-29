**Write the hook in `use-settled.ts`**: a debounce hook. A herb garden page calls it for a text and a number, because now it asks a slow register with every letter you type. The other files are fixed.

**Write the hook in `use-settled.ts`.** The other files are fixed.

`useSettled<T>(value: T, ms: number): T`

- On the first draw it gives the first `value` at once.
- After a change it goes on giving the value it gave before. The new one is given when it has not changed for `ms` milliseconds. Each change starts the wait again.
- **An empty text `""` does not wait.** It is given at once, and the value before it never comes back by itself.
- Only `""` is empty. The number `0` waits like any other: bed 0 holds the seedlings.

The clock of the page stands still. Two buttons move it on, and `setTimeout` follows it. The search waits 1 second, the gardener 2. The green panel shows what really went out.

Submit does not pass with a type error.

**Example.** Type `tulsi`: nothing goes out. After 1 second the panel says `Asked: tulsi`, once, and the page says `Found for tulsi: 1`. Empty the field: the page says `Write a name to search` at once.
