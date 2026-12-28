## The idea

Every hard line of this brief asks the same thing: **which steps do these answers need?** Next, Back, `Step 2 of 5`, the last list and the price all want to know. So answer it once, in one function, and keep in state only what cannot be worked out: the answers and the step that is open.

## Step by step

**1. The way, from the answers.**

```ts
export const pathOf = (answers: Answers) =>
  steps.filter((step) => needed[step.id]?.(answers) ?? true);
```

`needed` holds a small rule for each of the four steps that do not always come. The kitchen asks for a Wedding **and** for cooking in the hall, because an old `In the hall` may still lie in the answers.

**2. Nothing is deleted.** The list and the price go through `pathOf(answers)`, never through all the answers. The gas cylinders of a wedding stop counting when Meeting is chosen, and they are there again if the family comes back.

**3. Two kinds of Next.** On a normal walk it is the step after this one. After Change it is the first one that is not right yet:

```ts
const open = path.find((step) => wrongIn(step, answers).length > 0);
go(changing ? (open?.id ?? "look") : path[place + 1]!.id);
```

`changing` is switched on by Change and off at Look over. If the change opened new steps, `find` meets them by itself.

**4. One door between steps.** Every move goes through `go`: it opens the step and empties the errors, and the heading gets the focus after the drawing. `Booked` is one more place to go to.

## Common mistakes

- **Counting all the answers.** The meeting pays for gas.
- **Next always one step on.** To mend a phone number you walk the whole way again.
- **Next straight to Look over.** Meeting becomes Wedding, and nobody asks for the guests.
- **Emptying only what is on the way.** The next person finds the guests of a stranger.
- **Back without `type="button"`.** The Enter key presses the first submit button of a form, and that is then Back.

## In the interview

Spend ten minutes on `rules.ts` and say the table aloud as code. Then the plain walk, then the errors, then Look over. Leave Change and the focus for the last fifteen minutes: with one `go` each is a few lines. The interviewer watches what you put into state. If the price or the number of steps stands there, the next question will hurt.

## The whole solution

[[code-tabs]]
