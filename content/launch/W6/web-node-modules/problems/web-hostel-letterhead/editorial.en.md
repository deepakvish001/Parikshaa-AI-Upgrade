## The idea

There are two folders in this story, and they are easy to mix up. One is the folder **where the program lies**. The other is the **current folder**: where the person stood when the command was typed. `readFileSync("letterhead.txt")` looks in the current folder. The program was started from outside `office`, so it found the old letterhead there, without any error.

A file that belongs to the program should be found from the program's own place. Node tells you that place: `import.meta.dirname`.

## Step by step

**1. Build the path.** Take the program's folder and put the file's name after it:

```js
const path = join(import.meta.dirname, "letterhead.txt");
```

The result begins at the root of the disk. A path like that means the same file, whoever asks and from wherever.

**2. Read it as text** with `"utf8"`. The file ends with a line end of its own; `trim()` takes it away, so that you decide where the empty line comes.

**3. Print the rest.** `people[key]` is `undefined` for a name that is not on the list, and `??` then takes the name as typed.

## Common mistakes

- **`"./letterhead.txt"`.** In an `import`, `./` means "beside this file". In `readFileSync` it means "in the current folder". The same two signs, two meanings.
- **`"office/letterhead.txt"`.** It works from the hostel's folder, so it looks mended. Start the program from anywhere else and it finds nothing, or a wrong file.
- **Typing the address into the program.** The letter is right until the next move. Then someone changes the file, and nothing happens.

## At work

This is a classic: a program runs well by hand, then a timer or a server starts it from another folder and it cannot find its own files. Use the current folder only for a path that the user typed; for the program's own files, use its own place.

## The whole solution

[[code-tabs]]
