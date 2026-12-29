**Write `script.js`** so that a deleted recipe is offered back for a while. The other files are fixed. `SHOW_MS` in `time.js` is 8000 ms. The button `5 seconds later` moves the page's clock on.

**`Delete`** removes that `<li>` at once, and focus goes to `#title`. `#message` says `Dal dhokli deleted` (that recipe's name), and `#actions` with its two buttons is shown.

**One message at a time**

- A new message waits while another is on show. They come in delete order.
- Each stays for `SHOW_MS`. Then the next comes at once, with its own full time.
- With no message left, `#message` is empty and `#actions` is `hidden`.

**Time stands still** while the pointer is on `#box` **or** focus is inside it, also for a message arriving under a resting pointer. When both are away, the message gets the full `SHOW_MS` again.

**The two buttons** act on the message on show, which then leaves:

| Button | What it does | Focus goes to |
|---|---|---|
| `Undo` | puts the row back | that row's `Delete` button |
| `Close` | the recipe stays deleted | `#title` |

- "Back" means the list's first order, also when other rows were deleted meanwhile.
- When a message has left, its delete cannot be undone.

**Example.** Delete `Dal dhokli`, then `Aam ka achaar`. `Undo` puts `Dal dhokli` back between `Gajar halwa` and `Methi thepla`, and `Aam ka achaar deleted` appears.
