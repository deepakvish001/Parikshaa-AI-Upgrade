## The page can read the file itself

In React on its own, a component cannot wait. Data comes later, through an effect and a piece of state, and the first picture is empty. A page in the App Router is a **server component**, and that changes two things:

- It runs in Node, so it may open files, ask a database or use a secret.
- It may be `async`. Next.js waits for it, and sends the HTML when the data is in it.

So there is no effect, no state and no "loading" here. The page asks for the text, and the next line has it:

```tsx
const text = await readFile(join(process.cwd(), "lib", "register.txt"), "utf8");
```

`process.cwd()` is the project's folder. A path such as `./register.txt` would be looked for from there too, not from the folder of the page, which surprises many people.

## From text to rows

Take one step at a time, and each step stays easy to read: split into lines, trim them, leave out the empty ones and the notes, split the rest at `|`. Trim the parts as well, because the office adds spaces to keep its columns straight.

The seats become a number once, with `Number`. After that `0` is one clear case.

## What the visitor gets

The code of a server component never goes to the browser. Only what it returns goes. The notes were read on the server and left out there, so nobody can find them in the source.

This would be lost with a client component that gets the whole text as a prop: props of client components are written into the page. The screen would look the same, and the address of the office key would be public.

## Common mistakes

- **Forgetting `await`.** `readFile` gives a promise, and TypeScript says that a promise has no `split`.
- **Forgetting the empty lines.** An empty line splits into one empty part, and the page shows a row without a trek.
- **Making the page a client component.** Then `node:fs` cannot be imported at all.

[[code-tabs]]
