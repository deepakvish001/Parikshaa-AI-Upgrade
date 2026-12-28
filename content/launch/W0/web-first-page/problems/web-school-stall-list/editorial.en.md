## The idea

How you type the file and how the page looks are two different things. The browser squeezes Enter, Tab and any number of spaces into one single space. This is called **collapsing white space**.

It sounds annoying, but it is a gift. You can break long lines and push tags to the right to keep your file easy to read, and the page stays the same.

## Step by step

**1. The list.** Four things to sell are four separate pieces, so there are four pairs of tags:

```html
<p>Bhel puri - 20 rupees</p>
<p>Lemon water - 10 rupees</p>
```

A paragraph always starts on a new line, on a laptop and on a phone. The dash now does what the row of spaces could not: it parts the name from the price.

**2. The sentence.** Here the opposite went wrong. Someone thought that each line of the file needs a `<p>`. But a paragraph is a **thought**, not a line of the file. The page itself decides where to break it, depending on how wide the screen is.

## The `<p>` that stayed outside

It is tempting to keep the old pair and write the four new ones inside it. A paragraph cannot hold another paragraph. The browser shuts the outer one as soon as the next `<p>` comes, and the lonely `</p>` at the end makes one more. The result is an empty strip above the list and one below it.

## Common mistakes

- **More spaces, more Enter.** Ten or a hundred, the page shows one.
- **One `<p>` per line of the file.** On a wide screen the sentence then breaks in odd places.
- **Asking for a break inside a paragraph.** There are tags for this too; you will meet them in the next chapter. Separate things still need separate paragraphs.

## The whole solution

[[code-tabs]]
