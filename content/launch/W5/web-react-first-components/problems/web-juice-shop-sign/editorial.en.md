## The idea

A React page is built from functions. Each function returns a piece of the page, and React puts that piece where it belongs. Such a function is a component. What it returns is written as tags, in the middle of the JavaScript file. That way of writing is called JSX.

## Step by step

**1. Look at the finished one.** `OpeningHours` has three things: a name, a `return`, and tags in round brackets.

```jsx
export function OpeningHours() {
  return (
    <section className="hours">
      <h2>Open today</h2>
      ...
    </section>
  );
}
```

The word `export` lets `main.jsx` use the function. `className` is what JSX calls the `class` of HTML.

**2. Fill the empty section.** `ShopSign` has the same shape already. Only the inside is missing:

```jsx
<h1>Anand Juice Corner</h1>
<p>Sugarcane juice, ₹30 a glass</p>
<p>Mosambi juice, ₹50 a glass</p>
```

**3. Look at the page.** You never told the browser to add anything. You returned the tags, and `main.jsx` had already asked React to show them.

## Common mistakes

- **`return` alone on its line.** JavaScript ends the line there and gives back nothing. The tags below it are never reached, so the sign is gone, and no error tells you why. The bracket has to open on the same line: `return (`.
- **The `h2` copied with the rest.** The small plank has an `<h2>`, as it is a part of the shop. The name of the shop is the main heading of the page, so it is an `<h1>`.
- **Both juices in one `<p>`.** A new line in the file is only a space on the page, as in HTML. Two lines on the board need two tags.
- **Typing over the neighbour.** Both functions are in one file. Change the one whose name is in the task.

## The whole solution

[[code-tabs]]
