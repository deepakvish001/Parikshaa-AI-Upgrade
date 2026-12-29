**Repair the order in `index.html`, then the rules at the end of `style.css`.** Now the page looks right, but Tab jumps: first `Buy for ₹30`, then `+`, then back up.

**What people see**, top to bottom and left to right:

| Part | Order on the screen |
|---|---|
| `.trip`, less than 800 px | `.trip-name`, `.trip-picture`, `.booking`, one below the other |
| `.trip`, 800 px or more | `.trip-picture`, `.trip-name`, `.booking`, side by side |
| `.booking` | `.times`, `.tickets`, `.buy` |
| `.times` | `9:00`, `9:35`, `10:15` |
| `.tickets` | `−`, `2 tickets`, `+` |

**Keyboard**

- From the link `Ferry rules`, Tab goes to `9:00`, `9:35`, `10:15`, `−`, `+`, `Buy for ₹30`, then the link `Call the jetty office`. Shift+Tab goes the same way back.
- This holds at every width.

**HTML**

- The heading's part comes first, then the picture, then the booking. Only the picture, which takes no focus, may stand elsewhere on screen.
- Move elements only inside their own parent. Keep all classes, texts and labels.

For example, at exactly `800px` the picture is left of the heading. At 799 px it is below it.
