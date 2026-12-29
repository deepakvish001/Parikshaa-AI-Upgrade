**Write the async generator `toText(pieces)` in `stage.js`.** It decodes a report that comes a few bytes at a time, so that every letter can be read as soon as it is there. `main.js` puts it into a pipeline between the wireless and the screen.

`pieces` gives Buffers, one after another, cut anywhere. Together they are one UTF-8 text.

- **After each piece**, before the next one is asked for, yield one text: all letters that have become whole and were not given yet. If there are none, yield nothing or `""`.
- A letter whose bytes have not all come is held back. The letters before it are not.
- **When the pieces end** in the middle of a letter, yield one `\uFFFD` (`�`) for it. Otherwise nothing more comes.
- Several reports may come in at the same time. They must not mix.

**Example.** `node main.js pass.txt --piece=5` begins like this:

```
piece 536e6f772c
  text "Snow,"
piece 20e2889234
  text " −4"
piece c2b04320f0
  text "°C "
piece 9f8f9420e0
  text "🏔 "
```

With `--dies-after=17` the line goes dead after 17 bytes, inside `🏔`, and the last lines are:

```
line closed
  text "�"
pass.txt: Snow, −4°C �
```
