The hostel page shows all three blocks at once, and the three buttons above do nothing. **Make real tabs of them, in `index.html` and `script.js`.** Keep the given ids, classes and texts; `style.css` is ready and fixed.

**Names and roles**

- `.tabs` has `role="tablist"` and the name `Hostel blocks` (`aria-label`).
- Each button has `role="tab"`, and `aria-controls` with the id of its panel: `tab-kaveri` controls `panel-kaveri`, and so on.
- Each panel has `role="tabpanel"`, and takes its name from its tab with `aria-labelledby`.

**One open block**

- When the page opens, `Kaveri` is open. Only the panel of the open tab can be seen.
- The open tab has `aria-selected="true"` and the other two have `aria-selected="false"`.
- A click on a tab opens it.

**Keys, while a tab has the focus**

| Key | Opens and focuses |
|---|---|
| `ArrowRight` | the next tab; after the last one, the first |
| `ArrowLeft` | the tab before; before the first one, the last |
| `Home` | the first tab |
| `End` | the last tab |

- The `Tab` key goes to the tabs only once: it reaches the open tab, and from there the link in the open panel. So the open tab has `tabindex="0"` or none, and the other two have `tabindex="-1"`.
