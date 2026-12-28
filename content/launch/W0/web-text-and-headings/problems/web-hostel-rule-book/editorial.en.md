## The idea

Headings are the contents page of your page. A person who sees the page jumps from title to title with the eyes. A blind person does the same with a **screen reader**, a program that reads the page aloud: one key goes to the next heading, and it says the level too. "Mess, level 2. Meal times, level 3." So the level must tell the truth about what belongs to what.

## Step by step

**1. Find the parts.** Rooms, Mess, Visitors and Going home stand side by side. All four are `<h2>`.

**2. Find what lives inside.** Meal times, Guest plates and Sick meals are all inside Mess, so all three are `<h3>`:

```html
<h2>Mess</h2>
<h3>Meal times</h3>
<p>Breakfast 7:30 to 9, lunch 12:30 to 2, dinner 7:30 to 9.</p>
<h3>Guest plates</h3>
```

**3. Climb back.** Visitors is a new part, so it is an `<h2>` again. Going down you take one step at a time, from 2 to 3. Going up you may jump as far as you like.

The numbers prove it. Our style sheet counts the levels, so a wrong level gives a wrong number.

## Common mistakes

- **`<h4>` because it is small.** Now level 3 is missing, and a listener thinks a title was lost. Size is the work of the style sheet, and it can change any day.
- **`<h1>` for each part because it is big.** Then the book has five names.
- **One level down for each new title.** `<h3>`, `<h4>`, `<h5>` is not counting. Neighbours share a level.
- **Forgetting to climb back.** With `<h3>` on Visitors, the visiting hours become a rule of the mess.

HTML has levels up to `<h6>`. Most pages never need more than three.

## The whole solution

[[code-tabs]]
