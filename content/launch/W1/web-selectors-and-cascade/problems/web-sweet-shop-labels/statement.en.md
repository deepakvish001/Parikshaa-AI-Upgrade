At Gulab Mithai Ghar every label on the counter looks the same, and customers keep asking which sweets have nuts. The HTML is fixed, and its tags already carry names.

- `class="nuts"` is a name that **many** tags may share. In CSS a dot finds them all: `.name`
- `id="todays-special"` is a name that only **one** tag on the page has. In CSS a hash finds it: `#name`

**Write three rules in `style.css`:**

| Who | `color` | `background-color` | `border-color` |
|---|---|---|---|
| class `sugar-free` | `rgb(20, 83, 45)` | `rgb(196, 236, 208)` | |
| class `nuts` | `rgb(124, 45, 18)` | `rgb(254, 215, 170)` | |
| id `todays-special` | | `rgb(255, 243, 205)` | `rgb(217, 119, 6)` |

- One tag may carry several classes with a space between them, as in `class="tag nuts"`. Any one of them is enough to find it.
- A class may sit on any tag: a `span`, a `strong`, or a whole paragraph. The colours must come on all of them.
- **Open the second tray** adds more sweets with the same classes. They get the same colours.
- All other labels and cards stay as they are.

For example, the anjeer barfi gets one orange label and one green one, and only the motichoor laddoo has a golden card.
