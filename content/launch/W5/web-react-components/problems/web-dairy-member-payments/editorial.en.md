## The idea

The page needs to remember four small things: the sort, the village, the ids of the chosen and the ids of the paid. All the rest is worked out from them at every draw: the rows, the top box and the sum. Nothing can then disagree.

## Step by step

**1. Sort a copy, always from the register.**

```tsx
const sign = sort.direction === "ascending" ? 1 : -1;
return [...members].sort((a, b) => sign * compare(a, b, sort.by));
```

`sort` changes the array it is called on, so we copy first. It leaves equal rows in the order they had. As we always start from `members`, that is the register's order. The `sign` turns the comparison and not the finished list: for equal rows it is still 0, so they do not turn. `localeCompare` puts `iqbal` between Dattu and Lata, where people look for it.

**2. Remember ids, not places and not names.** A place changes with every sort, and two members are called Sunita Patil. A set of ids stays true.

**3. Keep two lists apart.** `open` holds the shown rows still to pay: the top box reads it and acts on it. `toPay` comes from all `members`: the sum must not forget who is hidden.

**4. Set `indeterminate` on the element.** It is a property of the box, and HTML has no attribute for it. A `ref` function gets the element after every draw:

```tsx
ref={(box) => {
  if (box) box.indeterminate = ticks > 0 && !all;
}}
```

**5. Keep the focus on Pay chosen.** After paying, nobody is chosen. A button that turned `disabled` at that moment would drop the keyboard's place. `aria-disabled` says the same and keeps it. With an empty set, paying changes nothing.

## Common mistakes

- **Choosing by place.** Sort once, and another member has the tick and gets the money.
- **Sorting the same array again and again.** The first order is lost, and equal rows stand as the sort before left them.
- **"All" takes hidden rows too.** You press it for one village and pay three.
- **`aria-checked="mixed"` on a real checkbox.** The box still looks empty: only `indeterminate` draws the dash.

## The whole solution

[[code-tabs]]
