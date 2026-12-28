## The idea

An object type is a list of promises: this object has a `rent`, and it is a number. TypeScript believes only what the type says. The data had a rent all along, but `Room` did not mention it, so every line that used it was an error.

## Step by step

**1. Read the first errors.** In `rooms.ts`, line 5, `'beds' does not exist in type 'Room'`: the data brings a field the type has not named. In `room.ts`, `Property 'beds' does not exist on type 'Room'`: you ask for a field the type has not promised. Both point at one place, the type.

**2. Write the fields.** Take them from the table, with a semicolon after each.

```ts
export type Room = {
  name: string;
  beds: number;
  attachedBath: boolean;
  rent: number;
};
```

Now the errors in `rooms.ts` and `main.ts` go too. One type is used in three files, so one repair helps all three.

**3. Finish the functions.** No error is left, but the page is still wrong. Types check the kind of a value, not your sum.

```ts
return room.rent * nights;
```

For the details, ask two small questions: is it one bed, and is the bath attached? `attachedBath` is a boolean, so it can stand alone before the `?`.

## Common mistakes

- **Copying a value for a type.** `rent: 900` is allowed as a type, but it means "always exactly 900". Write `number`.
- **`rent: string`.** Then `rooms.ts` turns red: `Type 'number' is not assignable to type 'string'`. The type must fit the data.
- **`rent: any`.** It silences the errors, and after that nobody warns you about `room.rent.length`.
- **`1 beds`.** The compiler cannot see this one. Try the garden side as well.

## The whole solution

[[code-tabs]]
