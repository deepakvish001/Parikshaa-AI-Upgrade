Imran drives a courier van across a market area laid out as a grid with `h` rows and `w` columns. He starts in the top-left crossing and must reach the warehouse in the bottom-right crossing. In every step he moves **one crossing right or one crossing down**.

Each crossing has a toll `g[i][j]`, and he pays it every time his route goes through that crossing, including the first and the last one. His manager pays at most `B` rupees for the whole trip.

**Count the routes whose total toll is at most `B`.** Two routes are different if they pass through at least one different crossing.

Write the function `countRoutes(h, w, g, B)` (in Python and C: `count_routes`) that returns this count.
