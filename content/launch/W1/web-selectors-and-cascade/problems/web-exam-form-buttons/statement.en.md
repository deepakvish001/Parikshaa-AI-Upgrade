A library's practice paper has a new theme, but an old kit pasted into `style.css` has very heavy selectors and keeps the buttons old. **Work only in `style.css`: let the theme win over the kit, and add three button states.**

**Who wins,** weakest first: the kit, then `base.css`, then `theme.css`, then your states. What only the kit sets, such as capital letters, still shows. "Evening colours" must work too.

| State of a button | Look |
|---|---|
| `aria-pressed="true"` | background `rgb(107, 33, 168)`, color `rgb(255, 255, 255)` |
| Disabled, also when it is pressed | background `rgb(226, 226, 220)`, color `rgb(82, 82, 78)`, `cursor: not-allowed` |
| Reached by keyboard | outline `3px solid rgb(214, 84, 0)`, `outline-offset: 2px` |

A mouse click shows no outline.

**Rules.** Do not change or delete the kit's rules; write around them. No `!important`.

**What you need.** `@layer a { … }` puts rules in a layer named `a`. A later layer beats an earlier one, however heavy the selectors are. A rule in no layer beats every layer. Layers stand in the order their names are first met; `@layer a, b;` only names them. `style.css` is linked first; `base.css` and `theme.css` already use the layers `base` and `theme`.

**Example.** By day "Save and next" has the background `rgb(14, 94, 84)`.
