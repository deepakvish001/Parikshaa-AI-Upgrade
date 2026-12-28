Every evening Raju puts up a notice in the mess of Sarayu hostel: what is for dinner, and how many plates of each dish to make. From today a program writes it.

**This program has no page.** It runs in Node, which is JavaScript outside the browser. So there is no `document` here, and no `alert`. It speaks with `console.log`, and each call prints one line. The program runs from its first line to its last, and then it ends.

People start such a program by typing a command in a terminal, a window that takes typed commands. Here the Run button does it for you:

```
node notice.js
```

The dishes are ready in `menu.js`. Each one has a `name` and its `plates`. **Finish `notice.js`** so that it prints exactly this:

```
Dinner tonight
1. Rajma: 110
2. Jeera rice: 140
3. Kheer: 64
Plates in all: 314
```

- The first line is always `Dinner tonight`.
- Then comes one line for each dish, in the menu's order, numbered from 1.
- The last line has the plates of all the dishes added up.

The menu changes every day, so it may have more dishes or only one. When the mess is closed it has none. Then the notice has just two lines: `Dinner tonight` and `Plates in all: 0`.
