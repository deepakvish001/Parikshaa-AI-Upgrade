## The idea

Node loads a module in two moves. First it follows every `import`, down to the files that import nothing. Then it runs the files from the bottom up, **each one once**. Two files that import each other have no bottom: one of them must run while the other has not begun.

## What happened here

`desk.js` asks for `rooms.js`, which asks for `students.js`, which asks for `rooms.js` again. Node is already busy with that one, so it does not start it a second time. It runs `students.js` first, whose line `Object.keys(beds)` needs `beds` from a file that has not run yet. A `const` without its value cannot be read, and so the error comes.

Why does `freeBeds` not fail in the same way? A `function` written with that word is ready before its file runs, and it is only called later, when an order comes. So a circle is not always an error. It is one that waits: swap two imports, and it falls.

## Step by step

**1. Find what both want.** Neither desk really wants the other's file. Both want the register.

**2. Give it a file of its own** that imports neither desk:

```js
export const register = openRegister();
```

Now there is a bottom, and `register.js` always runs first.

**3. Import it in both.** The line runs once, and every importer gets the same object, not a copy. A cot added in `rooms.js` is therefore seen in `students.js`.

**4. Cut the circle.** `rooms.js` counts the students in the register itself. Only `students.js` still imports `rooms.js`, one way.

## Common mistakes

- **Moving `Object.keys(beds)` into a function, and nothing more.** The error is gone, but the register is still opened twice, and each desk holds a book of its own.
- **Exporting a function that opens the register.** A module's lines run once, a function's lines run at every call.
- **Letting one desk own the register.** It works while `rooms.js` is imported first, and stops at the night desk.
- **Sharing the list, then replacing it.** After `register.students = …` whoever kept the old list still counts Kabir. Share the object that holds it, or change the list in place.

At work the shared thing is a database connection or the settings, in a file such as `db.js`: opened once, imported everywhere. When two files import each other, ask what third thing they both want.

## The whole solution

[[code-tabs]]
