## The idea

Two questions run through this page: **whose words are these**, and **in which language**? `<blockquote>` answers the first, `lang` the second. The slate needs both.

## Step by step

**1. The quote.** Only what Rukmini Kaki wrote goes in. The line about her is ours, so it comes after. `<cite>` holds the name of the booklet, because that is where a reader can find the words.

**2. The language goes down.** `lang` on a tag counts for everything inside it. One `lang="hi"` on the `<blockquote>` covers both paragraphs. `<html lang="en">` covers the rest.

**3. The turn back.** Inside the Hindi quote stand four English words. They would now be read as Hindi, so they get their own code (the dots stand for the Hindi words):

```html
<p>... <span lang="en">One pot, one turn.</span></p>
```

The nearest `lang` always wins.

**4. The same letters, another language.** Hindi and Marathi share one script. A program cannot be sure from the letters alone, so the driver's words say `mr`. A screen reader can then change its voice, if that voice is installed. The browser can choose a better font.

## Common mistakes

- **`<blockquote>` to push text to the right.** That is a look, and CSS does it.
- **`lang="hi"` on `<html>`.** Then the English story counts as Hindi.
- **`lang` on Hindi in English letters.** For "meetha kuan" the code is `hi-Latn`, not `hi`.

## Two more ways to write it

A short quote inside a sentence takes `<q>`, and the browser adds the quote marks itself:

```html
<p>She said, <q>One turn each</q>, and we stood in line.</p>
```

You can also hold a quote and its speaker together in a `<figure>`, with the speaker in a `<figcaption>`.

## The whole solution

[[code-tabs]]
