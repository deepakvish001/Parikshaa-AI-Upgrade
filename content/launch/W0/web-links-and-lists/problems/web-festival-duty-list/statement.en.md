**In `index.html`, turn the one list of twelve items into this nested plan.** Now cleaning the hall is number 10, just one more line:

```text
1. Make the flower carpet
   - Meera draws the circles
   - Devika brings the flowers
       - Marigold for the outside
       - Rose petals for the middle
2. Serve lunch on banana leaves
   - Arun lays the leaves
   - Fathima serves the rice
3. Pull the rope together
4. Clean the hall
   - Nikhil folds the mats
   - Sana takes the leaves to the compost pit
```

The inner list sits **inside the `<li>` it belongs to**: after its words, before its `</li>`.

```html
<ol>
  <li>Boil the rice
    <ul>
      <li>Ravi washes it</li>
      <li>Tara lights the stove</li>
    </ul>
  </li>
  <li>Eat</li>
</ol>
```

- Outside, one `<ol>` with four `<li>`: the steps, whose order matters.
- Steps 1, 2 and 4 each hold one `<ul>` with two helpers, whose order does not matter.
- `Devika brings the flowers` holds one more `<ul>`, with her two flowers.
- Step 3 is for everybody, so it has **no** inner list, not even an empty one.

Rules:

- Directly inside `<ol>` and `<ul>` only `<li>` may stand.
- All twelve texts stay, each once. Type no numbers and no dashes.

Example: `Arun lays the leaves` stands in a green box under `Serve lunch on banana leaves`, and the browser counts only 1 to 4.
