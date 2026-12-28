## The idea

The storage writes one key at a time. There is no "write both or none". So the page has to give two promises itself: **a pair that does not match is never used**, and **a save that fails half way is undone**. The `version` number in both keys is the thread that ties them.

## Step by step

**1. One place decides about trust.** A small function takes the two raw texts and gives an order, or `null`:

```js
if (!Number.isInteger(first.version) || first.version !== second.version) return null;
```

All of it stands in `try`. Broken text makes `JSON.parse` throw, and the text `null` makes `first.version` throw. Both mean the same: no trust.

Why the first half of the test? In a phone from before versions, both are `undefined`, and `undefined !== undefined` is `false`. Without it, two texts with no number would count as a match.

**2. Three ways to open.** A trusted pair is shown. Otherwise the usual order is shown, and `#status` says why: both keys missing is a new home, anything else is damage.

**3. Look before you write.** Before the first `setItem`, keep both raw texts:

```js
const oldMenu = localStorage.getItem(MENU);
const oldPeople = localStorage.getItem(PEOPLE);
```

**4. Write both, and undo in `catch`.** If the second write throws, the first has already changed its key. So both keys get their old text back. For a key that was not there, `getItem` gave `null`, and undoing means `removeItem`. Writing `null` would save the word "null".

**5. Move the number last.** The page takes over the new version only after both writes. After a refused save the old number is still right, and the next save uses the same one.

**6. The focus.** At 1 person `#less` is disabled, and a disabled button takes no keys. So the press that gets there hands the focus to `#more`, and the other way round at 6.

## Common mistakes

- **Only saying "Not saved".** The message is right, but the menu is already new and the people are old. The next time the page opens, a good order is lost.
- **Using the half that can be read.** Sambar rice from one save with 5 people from another is an order nobody gave.
- **Counting up before writing.** After a refused save the numbers have a gap.
- **Resetting the screen in `catch`.** The person would have to choose everything again.

## The whole solution

[[code-tabs]]

If you are free to choose the shape, one key with one JSON text needs none of this. Two keys come up when two parts of an app each have their own.
