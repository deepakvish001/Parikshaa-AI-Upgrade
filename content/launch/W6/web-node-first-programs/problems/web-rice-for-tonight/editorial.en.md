## The idea

A page gets its input from fields and clicks. A program gets it from **the words written after its name**. The same file then works for every evening, and nobody has to open the code to change a number.

Two facts about `process.argv` decide everything here. Your words begin at place 2. And every word is text, because the terminal knows only text.

## Step by step

**1. Take only your own words.** `slice(2)` leaves out Node and the file's path. The rest can go into names at once:

```js
const [students, guests = "0"] = process.argv.slice(2);
```

`guests = "0"` is a value for the case when nothing stands at that place. It is used only when the word is missing, never when it is there.

**2. Make numbers.** For JavaScript `+` has two meanings. Between two numbers it adds, but as soon as one side is text it joins. `"84" + "12"` is `"8412"`. So write `Number(students) + Number(guests)`.

**3. Multiply and print.** 96 plates of 150 g are 14400 g.

## Common mistakes

- **Adding text.** The plates come out as 8412. This one hides well, because `*` turns text into numbers by itself: `"84" * 150` is right, and only the `+` goes wrong.
- **Counting the places wrongly.** Place 0 is Node and place 1 is your file. A path is no number, so the answer is `NaN`.
- **Forgetting the missing word.** `Number(undefined)` is `NaN`, which means "not a number". One `NaN` spoils every sum it enters, so both lines go wrong.
- **Testing with `if (!students)`.** Once it is a number, 0 counts as false. An evening with 0 students then looks as if nobody had given a number.

At work you meet these words every day: `git commit`, `npm install`. Every one of these tools begins as you did here, by reading its own list of words.

## The whole solution

[[code-tabs]]
