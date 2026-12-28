## Three kinds of trouble

**The post is closed.** Nobody has made a mistake, and it happens every night. `askPost` says so with a value, and the page draws it as it draws snow and wind. Do not throw for things that you expect.

**The line is down.** The page has nothing to show. It could catch the error, but it is simpler to let it fly: Next.js puts a boundary around every page that has an `error.tsx` beside it.

**The layout fails.** Then there is nothing left to stand in. That is the case for `global-error.tsx`.

## error.tsx

It is a client component, always. The boundary has to work in the browser too, after a click on a link, and its button needs a click handler. The layout above it is not touched, so the green bar stays and the visitor can go elsewhere.

```tsx
export default function WeatherError({ retry }: { error: unknown; retry: () => void }) {
```

There are two functions among the props, and the difference is the whole point:

- `reset` clears the error and draws the same thing again. The failed answer came from the server and is still the same, so the error is back at once.
- `retry` asks the server for this part again, and then draws. That is what a person means by "Try again". It has been stable since version 16.3; older texts know only `reset`, together with `router.refresh()`.

In production `error.message` holds only a general sentence for errors from the server, so that nothing private gets out. Write your own words for people. The real error, with the name of the person to call, is in the server's log.

## An error in a layout

`error.tsx` stands **inside** the layout of its own folder. So it catches what the page throws, but not what that layout throws; this goes to the error file of the folder above. Above the root layout there is no folder, only `global-error.tsx`. It replaces the root layout, so it has to bring `<html>`, `<body>` and its own styles.

Keep it plain. The fewer things it needs, the fewer can fail with it. And ask whether a layout should wait for something that is only nice to have: here one `try` around the line of the day would be the kinder answer.

[[code-tabs]]
