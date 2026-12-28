A railway pass page uses `Tabs` twice: for the help and for the steps of the form. So far it is only a drawing. **Write `Tabs` in `tabs.tsx`.** The other files are fixed; the props are in `tab-types.ts`.

**Which tab is open**

- With `defaultValue` (the help), `Tabs` remembers the open tab itself and starts there.
- With `value` (the form), the open tab is always the one in `value`, also when the page changes it. A click or a key only asks, and the page may refuse.
- Both call `onChange` with the key of the tab the user asks for.

**What the page says**

- The row is a `tablist` named by `label`. It holds buttons with the role `tab`. Each panel is a `tabpanel`, named by its tab.
- The open tab has `aria-selected="true"` and `tabindex="0"`, the others `"false"` and `"-1"`.
- All panels stay in the page, the closed ones `hidden`, so typed text is kept.
- Both rows use the same keys, but every id is unique.

**Keys on a tab**

| Key | Asks for |
|---|---|
| `ArrowRight`, `ArrowLeft` | the next tab, the one before, going round |
| `Home`, `End` | the first, the last |

**Focus.** After a click on a tab or one of these keys, it is on the tab that is open then, also after a refusal. When the page itself changes `value`, the focus stays.

Submit does not pass with a type error.

**Example.** The name is empty. `End` on `1. Student` asks for `3. Dates`: `#why` says `Write your name in step 1 first.`, and step 1 stays open. `Next step` opens `2. Route`.
