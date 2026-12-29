**Do three jobs in `index.html`** on the computer lab card. HTML turns line breaks and many spaces into one space; these tags help:

- `<kbd>`: a key that you **press**. One tag for one key.
- `<code>`: a short piece for the computer inside a sentence: a command, a file's name, a word of a program.
- `<pre>`: a block that keeps **every space and line break** of the file.

1. Put `<kbd>` around every key: `Ctrl`, `N`, `S`, `C` and `Enter`, each time it comes. The `+` stays outside.
2. Put `<code>` around `print`, `bus.py` and `python bus.py` in the sentences.
3. Change the `<p class="program">` to `<pre class="program">`, with its closing tag too. Do not touch the five lines inside, and add no `<br>`.

All words stay.

Example, from another card:

```html
<p>Press <kbd>Alt</kbd> + <kbd>F4</kbd> to close <code>notes.txt</code>.</p>
<pre>
if rain:
    take_umbrella()
</pre>
```
