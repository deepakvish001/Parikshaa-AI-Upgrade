## The idea

An event knows two elements. `event.target` is the innermost one that was hit: the picture, the count, or the button itself. `event.currentTarget` is the one whose listener is running: always the button here. TypeScript cannot know what either will be, so both are `EventTarget | null`, a type with no `value` and no `setAttribute`.

## Step by step

**1. Read the error.** `Property 'value' does not exist on type 'EventTarget'` is the truth about a click on the picture: a picture has no `value`. `press` then gets `undefined` for a dish and stops with an error.

**2. Take the element that has the listener, and ask what it is.**

```ts
const button = event.currentTarget;
if (button instanceof HTMLButtonElement) show(press(button.value));
```

`instanceof` is a real question, asked while the page runs. Behind it TypeScript lets you read `value`. You can also do without the event: `dish` from the loop is the same element, and it needs the same question, because the list holds only `Element`s.

**3. Draw everything from the poll.** One press can change two dishes. So `show` goes through all four, writes the count and sets `aria-pressed` from one comparison, `dish.value === poll.mine`. Nobody has to remember which dish had the vote before.

**4. The keyboard comes free.** A `button` sends `click` for Enter and Space too. The target is then the button itself.

## Common mistakes

- **`event.target instanceof HTMLButtonElement`.** It builds, and it works with the keyboard and in the empty space. On the picture, the name and the count nothing happens.
- **`as HTMLButtonElement`.** It works with `currentTarget`. Write `target` by mistake and it builds as well: the word asks nothing.
- **Drawing only the pressed button.** The old dish keeps its mark and one vote too many.
- **`mousedown`.** The keyboard never sends it.

## The whole solution

[[code-tabs]]
