Four people collect their passes at a cricket ground. The three pass types were copied by hand, and today they no longer agree, so every front begins with `undefined`. **Repair `passes.ts`: the four types, then the functions `front` and `join`.** The type `Gate` and the function `back` are right.

An `interface` describes an object, like a `type` does. One can be built from another:

```ts
interface Vehicle { wheels: number }
interface Truck extends Vehicle { load: number }
interface Boat { sails: number }
type Both = Truck & Boat;
```

A `Truck` has `wheels` and `load`. `A & B` has the fields of both at once; `A | B` is only one of the two.

| Type | Fields |
|---|---|
| `Pass` | `name`, a text, and `gate`, a `Gate` |
| `StaffPass` | all of `Pass`, and `duty`, a text |
| `PressPass` | all of `Pass`, and `paper`, a text |
| `BothPass` | all of `StaffPass` and all of `PressPass` |

- `front(pass)` gives `Anjali Rao, North gate`.
- `join(staff, press)` makes one new pass with the fields of both. If the gates differ, the gate of the **staff** pass stays.

Write `name` and `gate` only once, in `Pass`. `promise.ts` checks the four types. In `passes.ts`, do not use `any`, `as` or a `@ts-` comment.

**Example.** On Saturday the last pass says `Vikram Solanki, North gate`, and below it `Duty: scoreboard, paper: Nagar Samachar`.
