**In `style.css`, colour each bus route through the property `--route`.** The other files are fixed. The button "Repaint route 7" gives `--route` another value on everything with class `.route-7`.

| Where | Value of `--route` |
|---|---|
| the whole page | `#3d4a5c` |
| `.route-12` | `#0b6b4f` |
| `.route-7` | `#b3261e` |
| `.route-31` | `#1f4fa3` |

- Three parts use this colour: `.number` and `.stripe` as background, `.link` as text colour.
- The school special has no route class, so it takes the page colour.
- A line `.connection` tells where to change the bus. It stands inside one route but has the class of **another**. Its number and link take the colour of that other route, whatever stands around it.
- After a press on the button all parts of route 7 are repainted, also its connection inside route 12. A second press brings the red back.

Example: in the box of route 12 the big 12, the line and the link below are green. The small 7 in the same box, and its link, are red.
