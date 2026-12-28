## The idea

Typed notes already have a structure: capitals for headings, spaces for columns, dashes for lists. A person sees it, a browser does not. Writing the page means asking of each block "what is this?" and choosing the element that says it.

## Step by step

**1. The frame.** Begin with what nobody sees on the page: `lang="en"` on `<html>` and a `<title>`. Then three empty landmarks beside each other: `<header>`, `<main>`, `<footer>`.

**2. The outline.** Write the one `<h1>` and the four `<h2>` before any text. If the headings alone tell the story, the rest has its place.

**3. The programme.** Rows and columns that belong together are a table. The first row names the columns, so its cells are `<th>`:

```html
<tr>
  <th scope="col">Time</th>
  <th scope="col">Item</th>
  <th scope="col">Who</th>
</tr>
```

**4. List and questions.** Three things to bring are a `<ul>`; the browser draws the bullets. Each question is a `<summary>` in its own `<details>`, with the answer below it. Without the word `open` it is closed.

**5. Facts for programs.** The day goes into `<time datetime="2027-01-16">`, and its text stays friendly. The two links let a parent call or write with one press:

```html
<a href="tel:+912162000118">02162 000 118</a>
```

The number in `href` has the country code and no spaces.

## Common mistakes

- **The footer inside `<main>`.** Then it is the end of the main part, not the page's footer, and a screen reader does not list it as a landmark.
- **`<td>` for the header row.** It can look the same in bold, but then no cell knows the name of its column.
- **`<time>` without `datetime`.** "Saturday, 16 January 2027, 4:30 pm" is not a form that a program can read.
- **Dashes with `<br>`.** It looks like a list, yet nobody hears "list, 3 items".

## The whole solution

[[code-tabs]]
