## The idea

`a && b` gives `b` when `a` is true, and otherwise it gives **`a` itself**. When `a` is `false`, that is no trouble: React draws nothing for `false`, `null` and `undefined`. But 0 is a number, and React draws numbers. So `{toCharity && <p>…</p>}` puts a lonely `0` on the shelf when nothing goes to charity.

The way out is a left side that is really true or false: `toCharity > 0`.

## Step by step

**1. Ask the list how long it is.** `umbrellas.length > 0` tells whether anything hangs there. There is something to show in both cases, so this is a choice with `? :`:

```jsx
{count > 0 ? (
  <>
    <p className="count">…</p>
    <UmbrellaList umbrellas={umbrellas} />
  </>
) : (
  <p className="none">No umbrellas today</p>
)}
```

Two elements stand in the first answer, so they need a fragment around them.

**2. One umbrella, many umbrellas.** Only the word changes:

```jsx
{count} {count === 1 ? "umbrella" : "umbrellas"} waiting
```

**3. The charity line.** It stands below the choice, because it does not depend on the list:

```jsx
{toCharity > 0 && <p className="charity">For charity this week: {toCharity}</p>}
```

**4. Press all five days.** Thursday and Friday have 0 for charity, Wednesday and Friday have an empty list.

## Common mistakes

- **`{toCharity && <p>…</p>}`.** Monday, Tuesday and Wednesday are fine. On Thursday a bare `0` stands below the umbrellas.
- **`{umbrellas.length && …}`.** The same 0 from another place: on Wednesday it stands above `No umbrellas today`.
- **`if (!umbrellas)`.** An empty list is still a list, and every list counts as true. So the shelf says `0 umbrellas waiting` above an empty rail.
- **No word for one.** `1 umbrellas waiting` is what you get when nobody pressed Tuesday.

## The whole solution

[[code-tabs]]
