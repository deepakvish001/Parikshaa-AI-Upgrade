At Neelkadavu jetty the ticket page looks right, but press Tab and the focus jumps: first `Buy for ₹30`, then `+`, then back up. The HTML has the wrong order, and CSS hides it. **Repair the order in `index.html`, and then the rules at the end of `style.css`.** You may change both files.

**What people see**, from top to bottom and left to right:

| Part | Order on the screen |
|---|---|
| `.trip`, less than 800 px | `.trip-name`, `.trip-picture`, `.booking`, one below the other |
| `.trip`, 800 px or more | `.trip-picture`, `.trip-name`, `.booking`, side by side |
| `.booking` | `.times`, `.tickets`, `.buy` |
| `.times` | `9:00`, `9:35`, `10:15` |
| `.tickets` | `−`, `2 tickets`, `+` |

**What the keyboard does**

- From the link `Ferry rules`, Tab goes to `9:00`, `9:35`, `10:15`, `−`, `+`, `Buy for ₹30`, and then to the link `Call the jetty office`. Shift+Tab goes the same way back.
- This holds at every width.

**In the HTML**

- The heading's part comes first, then the picture, then the booking. Only the picture, which takes no focus, may stand elsewhere on the screen.
- Move elements only inside their own parent. Keep all classes, texts and labels.

For example, at exactly `800px` the picture is at the left of the heading. At 799 px it is below it.
