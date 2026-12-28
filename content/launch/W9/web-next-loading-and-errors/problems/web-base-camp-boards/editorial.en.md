## Several pages at one address

A layout usually has one hole, `children`. A folder whose name begins with `@` makes one more, a **slot**. Its name is the name of the prop, and it does not appear in the address. So `/camp` is drawn from three pages at once: `page.tsx`, `@radio/page.tsx` and `@weather/page.tsx`.

One could also import two components into the page. What slots add is that each is a small page of its own, with everything that a page can have.

## Each with its own wait and its own trouble

`@radio/loading.tsx` is the fallback for the radio alone. The server sends the camp and the finished weather, and the radio's place is filled later. With one `loading.tsx` for the whole camp, the slowest board would decide when anything is seen.

`@weather/error.tsx` works in the same way. The error stops at the edge of the slot. `retry` asks the server again for this part.

The layout itself must not wait for either board. If it awaits the radio, only to show a number, everything inside it waits too, however many loading files there are.

## The address that a slot does not know

There is no `@radio/teams/page.tsx`. What should the slot show at `/camp/teams`?

- **After a click on a link** Next.js remembers what the slot showed, and leaves it. That is why everything looks right while you try it out.
- **After a reload, or when the address is typed,** there is nothing to remember. Then it draws `default.tsx`.

An empty default is a fault that is easy to miss: the boards vanish only for those who reload the page or open a link that a friend has sent. Here the board should be the same everywhere, so the default is the page:

```tsx
export { default } from "./page";
```

In version 16 the build fails when a slot that needs a `default.tsx` has none. Many copy the one that calls `notFound()` to get past the build. Then a reload of `/camp/teams` is a 404, although the page of the teams is there.

## When to use slots

For parts that live side by side, load by themselves and fail by themselves: a control room, a feed beside a chat. For two boxes that always come together, two components in a `Suspense` each are simpler.

[[code-tabs]]
