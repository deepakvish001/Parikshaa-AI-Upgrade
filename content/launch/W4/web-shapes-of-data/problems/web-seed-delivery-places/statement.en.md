**Repair `label.ts`: the type `Stop`, and the functions `label` and `villages`.** Now each label of the seed van's stops says `undefined, PIN undefined`.

A field can hold a whole object, read with two dots:

```ts
type Cover = { colour: string };
type Book = { title: string; cover: Cover };
// book.cover.colour
```

In `places.ts`, farms and shops are different types; both go to `label`. An object fits a type when it has the asked fields; extra ones do no harm (structural typing).

- `Stop` asks only for what a label reads: a `place` that holds a `village` and a `pin`, both texts.
- `label(stop)` gives the words `Kesla, PIN 461111`.
- `villages(stops)` gives how many different villages are in the list, as a number. Two stops are in the same village only when the village name **and** the PIN are the same. An empty list gives `0`.

`promise.ts` checks that `Stop` asks for no more than that. In `label.ts`, do not use `any`, `as` or a `@ts-` comment.

**Example.** Ramdayal Uikey's farm and the shop Kisan Beej Bhandar both get the label `Kesla, PIN 461111`. The round has five stops, and the page says `Villages on this round: 3`.
