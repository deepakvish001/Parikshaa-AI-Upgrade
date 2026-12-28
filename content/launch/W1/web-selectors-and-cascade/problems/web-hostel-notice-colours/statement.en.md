The warden's notice is typed and up on the board, but nothing in it catches the eye. This may be the first CSS you ever write, so look at the finished **rule** in `style.css`:

```css
h1 {
  color: rgb(30, 58, 95);
}
```

- `h1` says **who**: every `<h1>` tag on the page.
- Between `{` and `}` stands **what changes**: a property, a colon, a value, a semicolon.
- `color` is the colour of the text. `background-color` is the colour behind the text.

**Write three more rules like it in `style.css`:**

| Who | Property | Value |
|---|---|---|
| headings, the `<h2>` tags | `color` | `rgb(15, 94, 89)` |
| important words, the `<strong>` tags | `color` | `rgb(180, 28, 28)` |
| times, the `<time>` tags | `background-color` | `rgb(255, 224, 130)` |

- Each rule holds for every such tag, wherever it stands: in a paragraph, in a list or in a heading.
- **Show next week's notice** adds a second notice. Your rules colour it too.
- All other words keep their colour, and the `h1` rule stays as it is.

For example, "no water" turns red, and "9:00 am" gets a yellow background while its letters stay dark.
