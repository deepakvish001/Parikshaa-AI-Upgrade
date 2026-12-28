The neighbours played carrom on three evenings, and the board should name the best three players. So far it says `Nobody yet`. **Finish the component `BestThree` in `best-three.jsx`.** The other files are given.

A prop can also be a whole list or an object. The parent gives you one of each, in braces:

```jsx
<BestThree players={evening.players} match={evening.match} />
```

- `players` is a list with one object for each player, like `{ name: "Lata", points: 17 }`, in the order in which they played.
- `match` is one object, like `{ place: "Raju tea stall", boards: 8 }`. In JSX, `{match.place}` shows its place.

Keep the classes, and show in them:

- `place`: the place of the match
- `best`: the three players with the most points, the best one first, as one text: name, space, points, with a comma and a space between two players. If fewer than three played, name only those. No two players have the same points.
- `boards`: the number of boards, like `8 boards`

The list belongs to the parent. **Order of play** shows the same list after your board, and it must always stay in the order in which they played.

**Example.** On Friday `best` is `Rukhsar 31, Dennis 24, Lata 17`, and Order of play still begins with `Dennis`, `Lata`, `Rukhsar`.
