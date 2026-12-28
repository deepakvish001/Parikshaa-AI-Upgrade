## The idea

When a list or an object is a prop, your component does not get a copy. It gets the very list the parent holds. Reading it is fine. Changing it changes it for everybody who uses it, and here the row Order of play uses it too. So make a list of your own first, and work on that.

## Step by step

**1. Copy the list, then sort the copy.** `[...players]` is a new list with the same players in it. `sort` then turns only this new list round:

```jsx
const best = [...players].sort((a, b) => b.points - a.points).slice(0, 3);
```

`b.points - a.points` puts the most points first. `slice(0, 3)` takes three, or fewer when there are no more.

**2. Make one text of it.**

```jsx
const text = best.map((player) => `${player.name} ${player.points}`).join(", ");
```

`join` puts the comma only between two players, so two players work as well as three.

**3. Read the object with a dot.** `{match.place}` and `{match.boards}` are a text and a number. `{match}` alone stops the page: React cannot draw a whole object.

New browsers also have `players.toSorted(…)`, which gives a new list by itself.

## Common mistakes

- **`players.sort(…)`.** The best three are right, but Order of play now begins with Rukhsar. `sort` changes the list it is called on, and that list is the parent's. `reverse` and `splice` do the same.
- **Cutting before sorting.** `players.slice(0, 3)` takes the first three who played. On Friday these happen to be the best three. On Saturday they are not.
- **Sorting the points as text.** As a text, 9 comes after 36, because 9 is bigger than 3. Then Harpreet wins Saturday with 9 points.
- **`best[2].name`.** On Sunday only two played, `best[2]` is `undefined`, and the page goes empty.

## The whole solution

[[code-tabs]]
