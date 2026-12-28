Farida's result page has five tabs, but `Overall`, `Sem 3` and `Sem 4` are not out yet. The roles and the starting state are in the HTML. **Write `script.js`.** The other files are fixed.

A tab is **locked** while it has `aria-disabled="true"`. The exam office's `Publish` buttons change that to `"false"`, and the tab is then like any other.

**A click**

- On a tab that is not locked: it opens. Only its panel can be seen. It has `aria-selected="true"` and `tabindex="0"`; the other tabs have `"false"` and `-1`. `#hint` becomes empty.
- On a locked tab: nothing opens or closes. `#hint` says `Sem 3 is not out yet`, with the text of that tab.

**A key, while a tab has the focus**, opens and focuses:

| Key | Tab |
|---|---|
| `ArrowRight` | the next one that is not locked; after the last place, on from the first |
| `ArrowLeft` | the one before that is not locked; before the first place, on from the last |
| `Home` | the first one that is not locked |
| `End` | the last one that is not locked |

The arrows count from the tab with the focus. After a click that can be a locked one.

**Example.** At first, `ArrowRight` on `Sem 2` opens `Sem 1`. After `Publish Sem 4` it opens `Sem 4`, and `Sem 3` is still passed over.
