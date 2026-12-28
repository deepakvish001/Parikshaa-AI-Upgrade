In the office register every link looks alike: a file, a phone number, a web page. The HTML is fixed and has no classes, but each tag tells what it is in its **attributes**. CSS finds those with square brackets:

- `[name]`: the attribute is there, with any value or none
- `[name="abc"]`: its value is exactly `abc`
- `[name^="abc"]`: begins with `abc`
- `[name$="abc"]`: ends with `abc`
- `[name*="abc"]`: has `abc` somewhere

**Write five rules in `style.css`:**

| Who | Property | Value |
|---|---|---|
| links whose `href` ends with `.pdf` | `color` | `rgb(170, 24, 44)` |
| links whose `href` begins with `tel:` | `color` | `rgb(6, 95, 70)` |
| links with `leave` anywhere in `href` | `border-color` | `rgb(217, 119, 6)` |
| links with a `download` attribute | `background-color` | `rgb(222, 235, 250)` |
| `li` rows whose `data-state` is exactly `new` | `background-color` | `rgb(255, 246, 209)` |

- One link may fit several rules, and gets all their looks.
- `pdf-on-phone.html` is no PDF file, `renewed` is not `new`, and `telephone-list.html` is no phone number.
- `download` may stand alone or hold a file name.
- **Show older circulars** adds rows, and the rules hold there too. Everything else stays as it is.
