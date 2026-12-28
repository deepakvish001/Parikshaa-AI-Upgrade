## The idea

The old type was one bag: every fact could be there or not. `start` forgot the km, the type allowed it, and `undefined + 4` became `NaN`. A better type cannot hold a wrong ride. We write one shape for each state, with only the facts that this state has. The word in `kind` tells the shapes apart.

## Step by step

**1. Write the states.** Three of them share the facts of a trip, so we name these once.

```ts
type Trip = { from: string; km: number; minutes: number };
export type Ride = { kind: "free" } | ({ kind: "riding" } & Trip) // and two more
```

Now a free auto has no `fare` to read, and a ride without `km` is an error where it is made.

**2. Write the actions the same way.** Here `type` is the word that tells them apart. Inside `case "drive"` TypeScript knows that `action.km` is there and is a number.

**3. Ask for the state in each case.**

```ts
case "drive":
  return ride.kind === "riding" ? { ...ride, km: ride.km + action.km } : ride;
```

The question does two jobs. It is the rule of the table, and after it `ride.km` is known. The spread makes a new object, so the kept ride stays as it was.

**4. Give back `ride` itself when nothing happens.** The page compares the two with `===`. The same object means "nothing happened", and no step is kept.

**5. Leave out `default`.** The function promises a `Ride`. If you forget a case, or add a seventh action one day, some way through the function ends without a `return`. TypeScript tells you so. With `default: return ride` that button would just do nothing.

## Common mistakes

- **`ride.km += action.km` before the copy.** The kept ride changes too, so `Undo` goes back to a wrong number.
- **`{ ...ride }` when nothing happens.** It looks the same, but it is another object, and `Undo` gets empty steps.
- **`minutes: action.minutes`.** Right for the first halt; the second one wipes out the first.
- **`action: any`.** The errors are gone, and so is the help: `action.kms` would pass as well.

## The whole solution

[[code-tabs]]
