In the hostel every duty goes round: residents take turns at the water cooler, floors are swept one after another. One small function serves all the lists. **Write `after` in `after.ts`.** The other files are fixed.

`after(list, now)` gives the one that comes after `now` in `list`:

- After the last one it is the first one again.
- If `now` is not in the list, it is the first one too.
- For an empty list the answer is `undefined`, and the page writes `Nobody on this list`.

No list holds the same one twice. Floor `0` is the ground floor.

**The types must agree.** A function can have a type of its own, named in `< >` after the function's name and filled in at each call. Use one, so that what comes out has the type that went in, or is `undefined`. `rules.ts` holds lines that must be refused, each under `@ts-expect-error`. If your types let one through, that comment is itself an error, and Submit does not pass with a type error. Do not use `any` or `as` in `after.ts`.

**Example.** Meera has the water cooler, so next is `Faizan, room 14`. Tenzin rang the bell and has moved out, so next is `Meera, room 12`. After `Floor 1` comes `Ground floor`, then `Floor 2`.
