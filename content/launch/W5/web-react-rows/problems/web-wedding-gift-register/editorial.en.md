## The idea

A `key` answers one question for React: which of the old rows is this? The tick and the words live in the fields of the row, so they go wherever that row goes. A good key therefore belongs to the gift, never changes, and is not shared with another gift.

## Step by step

**1. Test the candidates.**

- the place: changes for every gift when one comes on top
- the guest: the Sharma family comes three times
- guest and gift together: there are two silver coins from the same family
- `gift.id`: given once, never changed

**2. One row for each gift.** `GiftRow` is the outermost thing that `map` returns, so the key goes there:

```jsx
{gifts.map((gift) => (
  <GiftRow key={gift.id} gift={gift} />
))}
```

`key` is a note for React. `GiftRow` does not get it as a prop, and does not need it.

**3. The number** comes from the same array: `{gifts.length}`.

## Common mistakes

- **`key={index}`.** After Next gift, number 104 is at place 0 and gets the words written for 103. Without any key React does the same.
- **`key={gift.guest}`.** Two rows with one name. React hands the old row to the first of them, so the words for the coin stand beside the cooker, and an old row can even stay on the page.
- **Guest and gift joined.** It works until the day of the second coin. If the data has an id, take it.
- **`gifts.length - index`.** Clever for a list that only grows on top. Turn the list, and every row has a different key again.

## The whole solution

[[code-tabs]]
