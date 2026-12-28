A seed van goes to farms and to shops, and every stop gets a label. Now each label says `undefined, PIN undefined`. **Repair `label.ts`: the type `Stop`, and the functions `label` and `villages`.** The other files are fixed.

A field can hold a whole object. Then one type stands inside another, and you read it with two dots:

```ts
type Cover = { colour: string };
type Book = { title: string; cover: Cover };
// book.cover.colour
```

Open `places.ts`: farms and shops are two different types, and both go to the same `label`. An object fits a type when it has the fields the type asks for. Its other fields do no harm.

- `Stop` asks only for what a label reads: a `place` that holds a `village` and a `pin`, both texts.
- `label(stop)` gives the words `Kesla, PIN 461111`.
- `villages(stops)` gives how many different villages are in the list, as a number. Two stops are in the same village only when the village name **and** the PIN are the same. An empty list gives `0`.

`promise.ts` checks that `Stop` asks for no more than that. In `label.ts`, do not use `any`, `as` or a `@ts-` comment.

**Example.** On Monday, Ramdayal Uikey's farm and the shop Kisan Beej Bhandar both have the label `Kesla, PIN 461111`. The round has five stops, and the page says `Villages on this round: 3`.
