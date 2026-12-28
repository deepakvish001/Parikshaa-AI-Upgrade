The coach settles the relay team with the keyboard. **Write `script.js`**: draw both lists of `runners.js`, and let the keys carry a runner.

**Each runner is an `<li>`** in `#team` or `#reserves`, with one `<button class="runner">` in it. Its text is the name. `aria-pressed` is `"true"` while that runner is in hand, else `"false"`.

**Keys, on the runner that has the focus**

| Key | What happens | `#said` |
|---|---|---|
| `Space`, `Enter` or a click | picks up | `Asha, picked up, 1 of 3 in Team` |
| the same again | puts down | `Asha, put down, 2 of 3 in Team` |
| `ArrowUp`, `ArrowDown` | one place up or down | `Asha, 2 of 3 in Team` |
| `ArrowLeft` | to Team | `Latha, 2 of 4 in Team` |
| `ArrowRight` | to Reserves | `Asha, 1 of 4 in Reserves` |
| `Escape` | back where they were picked up, and put down | `Asha, back, 1 of 3 in Team` |

- In the other list a runner takes the **same place number**, or the last place if it is too short.
- If Team already has 4, `ArrowLeft` moves nobody: `#said` is `Team is full`, the runner stays in hand.
- At the end of a list, or already on that side, an arrow changes nothing.
- Arrows and `Escape` do nothing on a runner who is not in hand.
- Picking up another runner puts the first one down where they are.

The **focus stays on the runner** through every step. An empty list takes runners too.
