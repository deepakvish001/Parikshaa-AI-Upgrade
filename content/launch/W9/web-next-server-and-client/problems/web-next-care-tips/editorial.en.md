## The idea

Until now you wrote React for the browser. In Next.js the first place a component runs is the **server**. For a page that only shows things this is good: the visitor gets ready HTML, and the component's code is never sent.

But a click happens in the browser, long after the server has finished. Someone must be there to hear it. `"use client"` puts the component's code there too.

| | Runs on the server | Runs in the browser | Clicks and state |
|---|---|---|---|
| ordinary component | yes | no | no |
| file with `"use client"` | yes, for the first HTML | yes | yes |

Look at the second row: a client component is drawn on the server **as well**. That is why the buttons are in the HTML before any script has run.

## Step by step

**1. The first line.** `"use client"` stands at the very top of the file, above the imports.

**2. The state.** Now this is plain React. One `open` for each `CareTips` on the page:

```tsx
const [open, setOpen] = useState(false);
```

The page draws `CareTips` three times, so there are three states. Each fabric opens by itself, with no extra work.

**3. What is seen.** The word on the button and the list both follow from `open`.

The page itself has no `"use client"`. It hears no click, so it can stay on the server. Only the small part that needs the browser goes there.

## Common mistakes

- **`useState` without `"use client"`.** The site does not build. Next.js names the file and says that `useState` works only in a client component.
- **`let open = false`.** The click changes the variable, but React does not know and draws nothing again. That is what state is for.
- **`setOpen(true)`.** The tips open, but they never close. The new value must be the opposite of the old one.
- **The button's words never change.** The tips are open and the button still says `Show`. Someone who listens to the page then cannot tell what a click will do.

[[code-tabs]]
