## Two texts, not one

The field and the list both read `text`. When it changes, React works out the whole page, and the letter is shown only when 1500 names are ready too. So give the page two texts: `text` for the field, and an older one for the list.

```tsx
const listText = useDeferredValue(text);
```

React first draws the page with the new `text` and the old `listText`. Then, in its free time, it draws once more with the new `listText`. If another letter comes in between, it drops that work and shows the letter first.

## The list has to sit out the first round

The first round still runs `PhoneBook`, and `PhoneBook` calls `NameList` again, for the same old text. Nothing is won yet. `memo` lets the list skip a round in which its props are the same:

```tsx
const Names = memo(NameList);
```

"The same" is meant strictly. A function written inside `PhoneBook` is a new one each time, so `onNote` would break it. `useCallback` with `[]` keeps one function. It must not read `pad`, because it would see the empty pad of the first round for ever. It hands React a small function instead, which gets the pad of that moment:

```tsx
setPad((now) => (now.includes(person) ? now : [...now, person]));
```

## The mark

There is nothing to store. The list is old exactly when the two texts differ: `aria-busy={text !== listText}`.

## Common mistakes

- `useDeferredValue` without `memo`: the list is drawn with every letter, and then a second time.
- `useCallback(…, [pad])`: right while you write, but every note makes a new function and draws all the names.
- `useCallback(…, [])` that reads `pad`: the second note throws away the first.
- No mark: for a moment the names of an older search look like the answer.

## Other ways, and when to do nothing

Two states with `startTransition` around the second one do the same. A timer of 200 ms does too, but it makes a fast phone wait as well. For a list of 50 names none of this is needed: plain code is quicker to read, and nobody feels the difference.

## The whole solution

[[code-tabs]]
