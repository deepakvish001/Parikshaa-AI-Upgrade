## The idea

A web page is a text file. The browser reads it from top to bottom, but it does not understand the words. For it, `Munna Tea Stall` is no more important than the price of a chai. Pressing Enter in the file does not help either: without tags, everything runs together.

So we mark the text. A pair of tags says what the text between them **is**: this is the main heading, this is a paragraph. The text with its two tags is called an **element**.

## Step by step

**1. The heading.** `<h1>` opens, `</h1>` closes. The browser makes the text big and gives it its own line. A page normally has one `<h1>`: what the whole page is about.

**2. The paragraphs.** Each line of the board is a separate fact, so each gets its own pair:

```html
<p>We are closed on Monday.</p>
```

**3. The look.** The yellow colour and the dashed line come from the other file, `style.css`. It says how an `<h1>` or a `<p>` should look. It could not do so before, because there was no heading to colour.

## Common mistakes

- **No slash in the closing tag.** `<p>` at the end does not close anything. It opens one more paragraph, and that one is empty.
- **A slash that leans the wrong way.** `<\p>` is not a tag. The browser prints it on the page as plain letters.
- **One pair round everything.** One `<p>` is one paragraph, so its lines still run together.
- **`<h1>` only because it is big.** The tag says what a text is, not its size. Screen readers, the programs that read a page aloud for blind people, use headings to find their way.

## The whole solution

[[code-tabs]]
