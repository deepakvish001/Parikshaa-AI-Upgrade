## The idea

In the last problem a layout belonged to a folder, and the folder was a part of the address. Here `/booking` and `/rules` have no part in common, and still they need one layout.

For this there are folders with a name in brackets. Such a folder is called a **route group**. It gathers pages, but adds nothing to the address:

| File | Address |
|---|---|
| `app/(visitors)/stalls/page.tsx` | `/stalls` |
| `app/(sellers)/rules/page.tsx` | `/rules` |
| `app/(sellers)/rules/rule-card.tsx` | none, only `page.tsx` makes one |

The third line is useful too: what only one page needs can lie right beside it.

## Step by step

**1. The menu.** `app/(sellers)/layout.tsx` stands around both pages of the sellers. In the links you write addresses, not folders, so no brackets:

```tsx
<Link href="/rules">Rules</Link>
```

The root layout stands around both groups. So the step from one side to the other does not load the site anew.

**2. The card.** A file that ends in `.module.css` is a **CSS module**. You write `.card`, and Next.js makes a name out of it that no other file has. The import tells you this name:

```tsx
import styles from "./rule-card.module.css";

<article className={styles.card}>
```

The stall card has a class `card` as well, and so has `globals.css`. None of them disturbs the others.

At work, a site often has groups such as `(shop)` and `(account)`. Global CSS is kept for what really holds everywhere: colours, fonts, the body.

## Common mistakes

- **`href="/(sellers)/rules"`.** The brackets exist only in your project. Nobody finds a page at this address.
- **One menu for both.** Showing all links to all people is what the fair wanted to get rid of.
- **An ordinary `rule-card.css` with `.card`.** On `/rules` all looks well. But the styles stay loaded when the visitor walks on by a link, and the white card on the home page turns green. After a reload it is white again. Such faults are hard to find.
- **`className="card"` with a module.** On the page the class has another name, so your rules do not hold. Write `styles.card`.

[[code-tabs]]
