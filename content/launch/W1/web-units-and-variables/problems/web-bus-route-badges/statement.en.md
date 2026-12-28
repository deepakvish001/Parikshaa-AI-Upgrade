At Shivaji Depot people find their bus by its colour, but on the new web page every route is grey. The depot also likes to try new paint: the button "Repaint route 7" gives `--route` another value on everything with the class `.route-7`. **In `style.css`, colour each route through the property `--route`.** The other files are fixed.

| Where | Value of `--route` |
|---|---|
| the whole page | `#3d4a5c` |
| `.route-12` | `#0b6b4f` |
| `.route-7` | `#b3261e` |
| `.route-31` | `#1f4fa3` |

- Three parts use this colour: `.number` and `.stripe` as their background, `.link` as its text colour.
- The school special has no route class, so it takes the colour of the page.
- A line `.connection` tells where to change the bus. It stands inside one route but has the class of **another**. Its number and link take the colour of that other route, whatever stands around it.
- After a press on the button all parts of route 7 are repainted, also in its connection inside route 12. A second press brings the red back.

Example: in the box of route 12 the big 12, the line and the link below are green. The small 7 in the same box, and the link beside it, are red.
