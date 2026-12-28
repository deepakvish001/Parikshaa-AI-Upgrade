This card hangs in the school's computer lab. New students cannot tell a key from a common word, and the program has run together into one line.

You know that HTML turns a line break and many spaces into one space. Three tags help here:

- `<kbd>`: a key that you **press**. One tag for one key.
- `<code>`: a short piece for the computer inside a sentence: a command, a file's name, a word of a program.
- `<pre>`: a block that keeps **every space and every line break** as they are in the file.

**Do three jobs in `index.html`:**

1. Put `<kbd>` around every key: `Ctrl`, `N`, `S`, `C` and `Enter`, each time it comes. The `+` stays outside.
2. Put `<code>` around `print`, `bus.py` and `python bus.py` in the sentences.
3. Change the `<p class="program">` to `<pre class="program">`, with its closing tag too. Do not touch the five lines inside, and add no `<br>`: they are already right.

All the words stay as they are.

Example, from another card:

```html
<p>Press <kbd>Alt</kbd> + <kbd>F4</kbd> to close <code>notes.txt</code>.</p>
<pre>
if rain:
    take_umbrella()
</pre>
```
