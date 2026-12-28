The college wants to send links that open the right tab. **Write `script.js`** so that the tab stands in the address. The other files are fixed, and the roles are in them.

The tab `tab-fees` has the panel `panel-fees` and the hash `#fees`; the other three follow the same pattern.

**The open tab**

- It is the one in the address, also when the page is opened with a hash. With no hash, or one that names no tab (`#2025`), it is the first tab, and there is no error.
- It has `aria-selected="true"` and `tabindex="0"`; the others have `"false"` and `-1`. Only its panel can be seen.

**What changes it**

- A click on a tab opens it and puts its hash in the address.
- A link in a panel, such as `#documents`, opens that tab. The link is hidden now, so the focus goes to the opened tab.
- `Back` opens the tab before. The focus stays on `Back`.

**Keys, while a tab has the focus**, open and focus a tab and change the address:

| Key | Tab |
|---|---|
| `ArrowRight` | the next; after the last, the first |
| `ArrowLeft` | the one before; before the first, the last |
| `Home`, `End` | the first, the last |

A click on another tab or a link is one step for `Back`. A key is **not**: its tab takes the place of the present step.

**Example.** At first, click `Documents`, then press `ArrowRight`: `Show link` says `#dates`. One `Back` opens `Courses`.
