A recipe deleted by mistake should be offered back for a short time. **Write `script.js`.** The other files are fixed. `SHOW_MS` in `time.js` is 1500 ms.

**`Delete`** removes that `<li>` at once, and the focus goes to `#title`. `#message` says `Dal dhokli deleted` (that recipe's name), and `#actions` with its two buttons is shown.

**One message at a time**

- If a message is on show, a new one waits. Messages come in the order of the deletes.
- Each one stays for `SHOW_MS` and then leaves. The next one comes at once and gets its own full time.
- With no message left, `#message` is empty and `#actions` is `hidden`.

**Time stands still** while the pointer is on `#box`, or while the focus is inside it; one of the two is enough. This also holds for a message that arrives under a resting pointer. When both are away, the message gets the full `SHOW_MS` again.

**The two buttons** act on the message on show, which then leaves:

| Button | What it does | The focus goes to |
|---|---|---|
| `Undo` | puts the row back | the `Delete` button of that row |
| `Close` | the recipe stays deleted | `#title` |

- "Back" means the first order of the list, also when other rows were deleted meanwhile.
- When a message has left, its delete cannot be undone.

**Example.** Delete `Dal dhokli`, then `Aam ka achaar`. `Undo` puts `Dal dhokli` back between `Gajar halwa` and `Methi thepla`, and `Aam ka achaar deleted` appears.
