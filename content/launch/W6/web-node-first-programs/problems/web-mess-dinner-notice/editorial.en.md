## The idea

You already know this JavaScript. Arrays, loops and template strings are the same in Node as in a page. What is different is the life of the code.

A page stays open and waits for clicks. A program like this one waits for nobody. Node reads the file, does the first line, then the next, and after the last line the program is over. So **the order of your lines is the order of the output**, and a value must be ready before the line that prints it.

## Step by step

**1. The title.** It is printed before the loop, so it comes once and it comes first.

**2. One line for each dish.** `forEach` gives you the dish and its place. Places start at 0 and people count from 1, so print `i + 1`:

```js
dishes.forEach((dish, i) => {
  console.log(`${i + 1}. ${dish.name}: ${dish.plates}`);
  plates += dish.plates;
});
```

**3. The total.** `plates` starts at 0 before the loop and grows inside it. Only when the loop is over does it hold the whole sum. That is where the last line belongs.

Now think of the empty menu. The loop runs zero times, `plates` is still 0, and the last line is printed all the same. You need no `if` for this case, because the code is in the right order.

## Common mistakes

- **Making the last line too early.** A template string takes the value of `plates` at that moment. It does not change when `plates` grows later.
- **Printing the total from inside the loop.** With an empty menu the inside never runs, so the line is missing.
- **Using `document` or `alert`.** They belong to the browser. In Node the program stops with `document is not defined`.
- **Printing the array itself.** `console.log(dishes)` shows it as code, which helps you while you work, but it is no notice.

At work many small programs look like this one: a report every morning, a list for the printer. They start, print and end, and nobody has to open a page.

## The whole solution

[[code-tabs]]
