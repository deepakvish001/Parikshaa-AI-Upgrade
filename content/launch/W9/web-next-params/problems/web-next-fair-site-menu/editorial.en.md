## The idea

A page gets `params` and `searchParams`. A layout gets no address at all, on purpose: it stays while the pages change, so what it read at the start would soon be old. The part that needs the address must be a client component. In the browser it hears of every step.

`usePathname()` gives the path of the address, without the part behind the `?`, and draws the component again when it changes.

| Address | `usePathname()` |
|---|---|
| `/` | `/` |
| `/workshops/spinning` | `/workshops/spinning` |
| `/food?day=sunday` | `/food` |

## Step by step

**1. Make the menu a client component**, with `"use client"` as its first line. Only the menu: the layout and all pages stay on the server. The menu is still in the server's HTML, with the right link marked.

**2. Ask for the path** with `usePathname()` from `next/navigation`.

**3. Decide for each link.** It is current on its own page, or on a page below it. "Below" means: the same address, **then a slash**.

```tsx
function isCurrent(href: string, pathname: string): boolean {
  if (pathname === href) return true;
  return href !== "/" && pathname.startsWith(`${href}/`);
}
```

Home needs its own rule, for every address begins with `/`.

**4. Write the mark** as `aria-current="page"`. A screen reader says "current page" with it, and the CSS uses the same attribute. So the mark cannot be right for the eye and wrong for the ear. With `undefined` the attribute is left out.

There is also `useSelectedLayoutSegment()`. In the root layout it gives the first folder below it, `workshops` for both pages, and `null` at home.

## Common mistakes

- **`pathname.startsWith(href)` for all links.** Home is then marked on every page.
- **The slash forgotten.** `/workshops-for-schools` begins with `/workshops` too, and two links are marked.
- **Only `pathname === href`.** On `/workshops/spinning` nothing is marked.
- **`window.location.pathname` in an effect that runs once.** It is right for the first page. After a click the layout stays, the effect does not run again, and the mark stands still.

[[code-tabs]]
