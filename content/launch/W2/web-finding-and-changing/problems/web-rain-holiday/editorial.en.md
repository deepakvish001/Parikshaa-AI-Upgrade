## The idea

`querySelector` gives you one element, the first that fits. Here you want **all** of them. Its sister `querySelectorAll` gives a list of every element that fits, and a list you already know how to walk over.

## Step by step

**1. Find them all.**

```js
const statuses = document.querySelectorAll(".status");
```

The dot means "with this class". On Monday the list holds 6 elements, on Saturday it is empty. It is never `null`.

**2. Change them one at a time.** The list has no text of its own. Each element in it has:

```js
for (const status of statuses) {
  status.textContent = "Holiday";
}
```

With an empty list the loop simply does nothing, so a day without classes needs no extra `if`.

**3. Say how many.** Like an array, the list knows its `length`:

```js
off.textContent = `Classes off: ${statuses.length}`;
```

The number comes from the list you just walked over, so the line and the table cannot disagree.

**4. Look at the right moment.** The list is made when you ask for it, and does not grow or change later. When another day is picked, the old rows are gone and new ones stand there. So ask **inside** the function, each time it is called.

## Common mistakes

- **`querySelector` without `All`.** Only the first class of the day gets the holiday.
- **`statuses.textContent = "Holiday"`.** This puts a text on the list, not on the elements. There is no error, and nothing on the page changes.
- **Writing 6 by hand.** Tuesday has 4 classes. A loop up to 6 reaches for a fifth element that does not exist, and stops with an error.
- **Making the list once, at the top of the file.** It is right for Monday. On Tuesday it still holds Monday's elements, which are no longer on the page.

## The whole solution

[[code-tabs]]
