## The idea

`string | null` holds three messages here, not two: a name, an empty text and `null`. The last two both look like "nothing", and an `if (plate)` treats them alike. The school does not: one captain has answered, the other has not. So ask for the exact value.

## Step by step

**1. Read the error.** `Argument of type 'string | null' is not assignable to parameter of type 'string'` says that `engrave` needs a name, and sometimes gets `null`. That is where `Engrave: null` came from.

**2. Take the cases out one at a time.**

```ts
if (plate === null) return "Still to ask";
if (plate === "") return "Leave it blank";
return engrave(plate);
```

After the first line the type is `string`, so `engrave` is happy. TypeScript would let you stop there: the second line is for the captain, not for the compiler, since `""` is a `string` too.

**3. Count with the same question.** `filter((cup) => cup.plate === null)` keeps those who have not answered. The count and the names come from one list, so they always agree.

**4. Turn the form into an answer.** The tick box goes first, for it wins. Then trim. An empty field means that the name was taken back, and that is `null`, not `""`.

## Common mistakes

- **`plate ? engrave(plate) : "Still to ask"`.** Short, and it compiles, but it asks the captain again who wanted a blank plate.
- **`filter((cup) => !cup.plate)`.** The same slip in the count: the plate says `Leave it blank`, and the line above still asks for it.
- **Giving back `typed.trim()` when the field is empty.** That is `""`, so clearing a name orders a blank plate.
- **`plate!`.** It takes `null` out of the type, not out of the data. Forget the test, and nobody warns you.

## The whole solution

[[code-tabs]]
