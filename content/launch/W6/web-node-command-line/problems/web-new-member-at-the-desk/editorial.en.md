## The idea

A question on the terminal looks like a conversation, but the program only sees a **stream of lines**. Nobody promises that a line comes after its question. A quick clerk types ahead, and from a file all lines come at once. `rl.question()` hears only a line that arrives while it waits; the lines that come in between are lost. So keep the lines in a queue, and let every question take the next one.

## Step by step

**1. The queue.** The interface has one built in, its async iterator. Take it once, before the first `await`, so that it keeps every line from the start:

```js
const rl = createInterface({ input: process.stdin });
const lines = rl[Symbol.asyncIterator]();
```

**2. One question.** Write it, then take the next line:

```js
process.stderr.write(question);
const { value, done } = await lines.next();
```

`done` is what `rl.question()` cannot tell you: the input is over, and no answer will ever come. A chain of questions then waits for ever, and Node gives up with exit code 13 and a warning about an unsettled top-level `await`.

**3. Ask until it is right.** This is a `while`, because the second answer can be wrong too. One function takes the question, the rule and the complaint, and serves name, village and phone.

**4. Two outputs.** The clerk sees both on the screen. But `>> cards.txt` takes only standard output, so only the card may be there.

**5. Yes is a decision.** Ask whether the answer **is** `y`, not whether it is something other than `n`. For an empty line the safe answer is no.

## Common mistakes

- **Testing only by hand.** With a slow typist the chain of `rl.question()` works every time. Run it once with `< answers.txt`.
- **`if` for the second try.** `12345` and then `1234` makes a card.
- **`/\d{10}/` without `^` and `$`.** It finds ten digits inside twelve.

At work, packages such as `@inquirer/prompts` give menus and hidden passwords. The lines underneath are the same.

## The whole solution

[[code-tabs]]
