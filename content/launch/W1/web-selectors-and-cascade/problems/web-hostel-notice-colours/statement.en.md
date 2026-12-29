**Write three more CSS rules in `style.css`.** A finished rule is there:

```css
h1 {
  color: rgb(30, 58, 95);
}
```

- `h1` says **who**: every `<h1>` on the page.
- Between `{` and `}` stands **what changes**: a property, a colon, a value, a semicolon.
- `color` is the text colour. `background-color` is the colour behind the text.

| Who | Property | Value |
|---|---|---|
| headings, the `<h2>` tags | `color` | `rgb(15, 94, 89)` |
| important words, the `<strong>` tags | `color` | `rgb(180, 28, 28)` |
| times, the `<time>` tags | `background-color` | `rgb(255, 224, 130)` |

- Each rule holds for every such tag, wherever it stands: paragraph, list or heading.
- **Show next week's notice** adds a second notice. Your rules colour it too.
- All other words keep their colour, and the `h1` rule stays.

For example, "no water" turns red, and "9:00 am" gets a yellow background while its letters stay dark.
