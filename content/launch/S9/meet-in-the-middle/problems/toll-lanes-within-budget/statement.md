You get a grid with `h` rows and `w` columns. You start in the top-left cell and must reach the bottom-right cell. In every step you move **one cell right or one cell down**.

Each cell has a toll `g[i][j]`, and you pay it for every cell on your route, including the first and the last one. You can pay at most `B` for the whole trip.

**Count the routes whose total toll is at most `B`.** Two routes are different if they pass through at least one different cell.

Write the function `countRoutes(h, w, g, B)` (in Python and C: `count_routes`) that returns this count.
