Bhola sticks a label on every water can. The code for the labels was copied from the hostel's web page, and as a program it stops with an error. **Mend `heading.js` and `cards.js`** so that `node labels.js` prints exactly:

```
Water cans, block D
D-1 | Tenzin | 2
D-2 | Kabir | 1
D-3 | Empty room | 0
D-4 | Ishaan | 3
```

A label has the room, the student's first name and the number of cans. In some rooms `student` is `null`, or is not there at all. Such a label says `Empty room`. Every room gets a label.

At the end no error message is printed, and the exit code is 0, which means "all went well".

**How to read an error.** This one is from another program:

```
SyntaxError: Unexpected end of JSON input
    at JSON.parse (<anonymous>)
    at readSlip (file:///home/office/slips.js:4:21)
    at Array.map (<anonymous>)
    at file:///home/office/fees.js:7:22
```

The first line says **what** went wrong. The lines below say **where**, the newest call on top. (Node also shows the code of the place above all this.) `JSON.parse` and `Array.map` belong to JavaScript. Go down to the first line with a file of your own: `slips.js`, line 4. Start there. After you mend one error, run again: there may be another behind it.

**Node and the browser.** Both have `console`, `URL`, `setTimeout` and `fetch`. Only a browser has `document`, `window` and `alert`. Only Node has `process`.
