## The idea

Three elements can hold other elements, and people often choose between them by feeling. Ask two questions instead. Does this piece make sense alone, away from the page? Then it is an `<article>`. Is it a part of this page with its own title? Then it is a `<section>`. If both answers are no, it is a `<div>`.

## Step by step

**1. The groups.** "Water" means little without the board around it, but it is a part with a title. A `<section>` becomes a region for a screen reader only when it has a name. The title is on the page already, so point at it:

```html
<section class="group" aria-labelledby="water">
  <h2 class="group-title" id="water">Water</h2>
```

**2. The notices.** Each one has its own subject, date and text. The village's app could show it alone, so it is an `<article>`.

**3. The box.** `pins` makes columns and says nothing. A `<div>` is right for it.

**4. The outline.** Read only the headings aloud: "Notice board, Water, No water on Tuesday morning, …". Now Savitri knows where to go. The labels become ordinary paragraphs, and their class keeps the look.

**5. The date.** `<time>` keeps two versions of the day, one for people and one for programs:

```html
<p class="date"><time datetime="2027-02-04">4 February 2027</time></p>
```

## Common mistakes

- **Every box is a `<section>`.** Then a notice is no longer a piece of its own, and a box for the look gets a meaning it does not have.
- **A section without a name.** The page looks right, but the screen reader does not list it as a region.
- **Day and month in the wrong places.** `2027-04-02` is a real date, the 2nd of April, so no tool complains. The order is always year, month, day, with two figures for month and day.

## The whole solution

[[code-tabs]]
