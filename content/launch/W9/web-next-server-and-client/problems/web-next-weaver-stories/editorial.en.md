## The idea

A client component may not **import** a server component. What it imports goes to the browser with it, and this story may not go there. But a client component can still **show** one. It only has to be handed over from outside, already drawn.

You know the way from React: `children`. The fold says "here is a place for something", and does not know what will stand in it. The page is a server component. It may use both, so the page puts the story into the fold.

| Who | Where it runs | What it knows |
|---|---|---|
| the page | server | the fold and the story |
| the story | server | the data |
| the fold | server and browser | open or closed, and a place for `children` |

The browser gets the finished paragraphs. It never gets the code of `WeaverStory` or `lib/stories.ts`.

## Step by step

**1. The place.** `Fold` takes `children: ReactNode`.

**2. The state.** One `open` in each fold, so each works by itself. `aria-expanded={open}` follows from it.

**3. Closed, but there.** Hide the story and keep it in the page:

```tsx
<div hidden={!open}>{children}</div>
```

**4. The page** puts them together:

```tsx
<Fold name={weaver.name}>
  <WeaverStory id={weaver.id} />
</Fold>
```

This shape is used at work all the time: a dialog, tabs, a menu or a theme around the whole site are client components, and what is inside them stays on the server.

## Common mistakes

- **`import { WeaverStory }` in the fold.** The import pulls the story and its data into the browser's part. The site does not build.
- **`{open && children}`.** It looks right on the screen. But while the fold is closed, the story is not drawn into the server's HTML.
- **One state for all folds.** Opening the second story closes the first. That is a different thing, and nobody asked for it here.
- **`aria-expanded="false"` written once.** The story opens, but a screen reader goes on saying "collapsed". The value must follow the state.

[[code-tabs]]
