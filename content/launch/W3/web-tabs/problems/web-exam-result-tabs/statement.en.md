**Write `script.js`** for a result page with five tabs, where `Overall`, `Sem 3` and `Sem 4` are not out yet. The roles and start state are in the HTML; other files are fixed.

A tab is **locked** while it has `aria-disabled="true"`. The `Publish` buttons change that to `"false"`, and the tab is then like any other.

**A click**

- On an unlocked tab: it opens. Only its panel is seen. It has `aria-selected="true"` and `tabindex="0"`; others `"false"` and `-1`. `#hint` becomes empty.
- On a locked tab: nothing opens or closes. `#hint` says `Sem 3 is not out yet`, with that tab's text.

**A key, while a tab has focus**, opens and focuses:

| Key | Tab |
|---|---|
| `ArrowRight` | the next unlocked one; after the last place, on from the first |
| `ArrowLeft` | the unlocked one before; before the first place, on from the last |
| `Home` | the first unlocked one |
| `End` | the last unlocked one |

The arrows count from the focused tab, which after a click can be a locked one.

**Example.** At first, `ArrowRight` on `Sem 2` opens `Sem 1`. After `Publish Sem 4` it opens `Sem 4`, and `Sem 3` is still passed over.
