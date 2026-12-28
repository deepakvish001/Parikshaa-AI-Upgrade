## The idea

Three questions decide the design:

- **Where does the state live?** The buttons on one page and the tray under every page share it, and it must outlast a walk to `/metres`. Only the root layout stays on such a walk, so the state belongs there.
- **What must be client?** Only what is pressed: the provider, the tray and the button. The layout, the pages and the cards stay on the server.
- **What crosses the line?** Everything you hand to a client component is written into the HTML, seen or not.

## Step by step

**1. A provider around server children.** `CompareProvider` is a client component that takes `children`:

```tsx
<CompareProvider>
  {children}
  <CompareTray />
</CompareProvider>
```

The pages do not become client components by this. The server draws them and hands them over ready. Their code is not sent, so the browser has less script to load.

**2. Hand over three fields**: `id`, `name` and the finished `price`. Nothing else of the cloth travels.

**3. Move the focus before the button goes.** When a focused button vanishes, the focus is lost, and a person with a keyboard or a screen reader has to find the place again. During the press the neighbour is still on the page:

```tsx
const neighbour = chosen[at + 1] ?? chosen[at - 1];
const target = neighbour ? buttons.current.get(neighbour.id) : heading.current;
target?.focus();
toggle(cloth);
```

A heading takes the focus from code only with `tabIndex={-1}`.

**4. Lock the file.** If browser code imports `getCloths`, the whole list lands in a script, phones too. With `import "server-only"` the build stops instead.

## Common mistakes

- **Provider and tray in `app/page.tsx`.** On the way to `/metres` the page goes, and the state with it.
- **The whole `cloth` handed to the button.** Nothing looks wrong, but all eight phones are in the page's source.
- **The whole card made a client component**, because it has a button in it. It works, but the text of the card is now sent as HTML and as code. Only the button needs `"use client"`.
- **Only the next button gets the focus.** Removing the last cloth in the row then leaves the focus nowhere.

[[code-tabs]]
