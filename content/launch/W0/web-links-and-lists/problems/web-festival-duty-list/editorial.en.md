## The idea

A list inside a list says "these belong to that one". On the screen we see it by the space on the left. In the code only one thing says it: where the inner list stands. It has to be inside the `<li>` of its step.

## Move one `</li>`

Most people close the step first and then write the list of helpers:

```html
<ol>
  <li>Clean the hall</li>
  <ul>
    <li>Nikhil folds the mats</li>
  </ul>
</ol>
```

It looks nearly the same. But the `<ul>` is now a child of the `<ol>`, beside the step and not in it. Nikhil belongs to nobody. Move the `</li>` of the step below the inner list:

```html
<ol>
  <li>Clean the hall
    <ul>
      <li>Nikhil folds the mats</li>
    </ul>
  </li>
</ol>
```

Now a screen reader (a program that reads the page aloud) says: "4, Clean the hall, list, 2 items".

## Which list goes where?

- Outside the order matters, so `<ol>`. Lunch comes before the rope, and the cleaning last.
- Inside it does not, so `<ul>`. Arun and Fathima work at the same time.
- Each `<ol>` counts only its own `<li>`. The helpers take no number away, so the hall is step 4 again.

The same rule works one floor deeper: the flowers stand inside the `<li>` of Devika.

## Common mistakes

- **The deeper list one floor too high.** With the flowers beside Devika's `<li>`, step 1 looks right, but the flowers are not hers.
- **An empty `<ul>` in step 3.** Some want every step to look alike. An empty list promises names that never come.
- **All closing tags at the end.** The code has many. Move the text of each floor two spaces to the right, and every opening tag finds its closing tag straight below.

## The whole solution

[[code-tabs]]
