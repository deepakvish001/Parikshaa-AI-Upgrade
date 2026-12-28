The reading room of Tapti Hostel is open till 2 am, and its white page hurts the eyes at night. A button "Night colours" is there already: it sets `data-theme="dark"` on the `<html>` tag. A second press sets `data-theme="light"`. **Write the night colours in `style.css`.** The HTML and the script are fixed.

While the theme is `dark`:

| Part | Colour |
|---|---|
| page, `body` | `#15181d` |
| text of the page | `#e9e4d6` |
| `.card` | `#20252d` |
| border of `.card` | `#3b4350` |
| quiet lines, `.muted` | `#a8aeb8` |
| links | `#8fc7ff` |

- The form fields and the page's scroll bar have no colours of ours. The browser must draw them in its own dark colours.
- The yellow `.note` is a piece of paper, so it looks the same in both themes: paper `#ffe48f`, words `#2b2a26`, its `.muted` line `#655f52`.

Before the first press, and after every second one, all colours are the light ones that are given.

**Example:** press the button once: a dark page, pale words, dark fields, and one yellow note with dark words. Press it again: everything is as it was in the beginning.
