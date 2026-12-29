**Make real tabs of the three hostel block buttons, in `index.html` and `script.js`.** Keep the given ids, classes and texts; `style.css` is ready and fixed.

**Names and roles**

- `.tabs` has `role="tablist"` and the name `Hostel blocks` (`aria-label`).
- Each button has `role="tab"`, and `aria-controls` with its panel's id: `tab-kaveri` controls `panel-kaveri`, and so on.
- Each panel has `role="tabpanel"`, and takes its name from its tab with `aria-labelledby`.

**One open block**

- When the page opens, `Kaveri` is open. Only the open tab's panel is seen.
- The open tab has `aria-selected="true"`, the other two `aria-selected="false"`.
- A click on a tab opens it.

**Keys, while a tab has focus**

| Key | Opens and focuses |
|---|---|
| `ArrowRight` | the next tab; after the last one, the first |
| `ArrowLeft` | the tab before; before the first one, the last |
| `Home` | the first tab |
| `End` | the last tab |

- The `Tab` key stops on the tabs only once: it reaches the open tab, and from there the link in the open panel. So the open tab has `tabindex="0"` or none, and the others `tabindex="-1"`.
