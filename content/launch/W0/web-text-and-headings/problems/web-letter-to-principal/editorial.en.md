## The idea

Pressing Enter in the file does nothing on the page. You have two tags for "go down", and they say different things. `<br>` says: the same thing goes on, on the next line. A new `<p>` says: a new thought begins.

A good test: could you write it all in one line, with commas? "14 Tank Road, Ratlam 457001" is still one address. So its lines are broken with `<br>`.

## Step by step

**1. The address.** One paragraph, five lines, four breaks:

```html
<p class="address">
  The Principal<br>
  Sunrise High School<br>
  14 Tank Road<br>
  Ratlam 457001<br>
  Madhya Pradesh
</p>
```

`<br>` has no closing tag, because there is nothing to put inside it. You may meet it as `<br/>` too; it means the same.

**2. The message.** Who she is, what changed, what she asks: three thoughts, so three `<p>`. As soon as they are real, the style sheet can work on them. Each one now starts a little inside, as on paper. With two `<br>` it saw only one paragraph.

## Common mistakes

- **Two `<br>` for a gap.** It looks like two paragraphs, but a screen reader, the program that reads a page aloud, finds only one. And nobody can change the size of that gap from the style sheet.
- **A `<br>` between `</p>` and `<p>`.** The gap is there already. For a bigger one, change the style.
- **A `<p>` for each line of the address.** Five loose pieces with gaps, and nothing says that they belong together.
- **A `<br>` after the last line.** There is no next line, so it does nothing.

## The whole solution

[[code-tabs]]
