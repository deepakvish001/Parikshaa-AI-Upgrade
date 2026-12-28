## The idea

A card like this speaks in three voices. The teacher talks to the student, the student presses keys, and some text is for the computer. On paper we use boxes and other letters to tell them apart. In HTML we name them, and the style draws the boxes.

## Step by step

**1. One key, one tag.** `Ctrl` and `S` are two keys under two fingers, so there are two tags:

```html
<p>Press <kbd>Ctrl</kbd> + <kbd>S</kbd></p>
```

The `+` is on no key that you press here. It only means "together", so it stays outside.

**2. Words for the computer.** A file's name, a command and a word of the program go in `<code>`. A full stop after them stays outside, or the student will type it.

**3. The block of lines.** The five lines in the file were right from the start. A `<p>` squeezed them into one. `<pre>` (short for preformatted) shows them as typed. In Python the four spaces at the start of a line are part of the program, so losing them breaks it.

## Common mistakes

- **`<br>` after each line.** The lines come back, but the spaces at the start do not.
- **`<br>` inside `<pre>`.** Now each line ends twice, and empty lines appear.
- **Lines pushed in to look tidy.** `<pre>` shows the spaces of your HTML file too. Let the lines start at the left edge of the file.
- **A sign such as `<` in the program.** `<pre>` does not switch tags off. Write `&lt;` as before.

## Good to know

Long programs are often written as `<pre><code>`: `<pre>` keeps the lines, `<code>` says that they are code. Some books also use `<kbd>` for a whole command that you type. Choose one way and keep it on all your cards.

## The whole solution

[[code-tabs]]
