A watchman's log has four kinds of entry: `visitor`, `delivery`, `vehicle` and his own `note`. `log.ts` still calls a visitor a guest, so that button finds nobody. **Mend `log.ts`.** The other files are fixed.

- `FilterKind` is every kind of `Entry` but `note`. Take it from `Entry`, not from names joined with `|`.
- `kinds` is the list for the buttons: `visitor`, `delivery`, `vehicle`, in this order.
- `ofKind(entries, kind)` gives the entries of that kind, in their order. **The kind decides the type that comes out**: ask for `"vehicle"`, and each entry has a `plate`.
- `gateKnown(vehicles)` gives, as `GatedVehicle[]`, the vehicles whose `gate` is written down, in order. A gate may be missing or `null`; gate `0` is a real gate. In a `GatedVehicle` the gate is surely there. Take its type from `Vehicle`: the word `number` may not stand in `log.ts`.

A function given to `filter` can tell TypeScript what its yes means: `(entry): entry is Visitor => …`.

`rules.ts` holds lines that must be refused, each under `@ts-expect-error`. If one gets through, that comment is an error, and Submit does not pass. In `log.ts` use no `any`, and no `as` other than `as const`.

**Example.** By day, `visitor` shows Salma Ansari and Dorjee Bhutia. The known gates are `MH 12 AB 4417, gate 2` and `KA 05 MN 2290, gate 0`.
