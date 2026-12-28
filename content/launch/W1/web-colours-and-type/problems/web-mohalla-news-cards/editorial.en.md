## The idea

Dots do not cut anything. They only show **how a cut looks**. So for each text there are two questions: what makes the text stop, and what draws the dots at that place?

## Step by step

**1. The headline: one line.** Three properties work together, and each has its own job:

```css
.headline {
  overflow: hidden;
  white-space: nowrap;
  text-overflow: ellipsis;
}
```

`white-space: nowrap` keeps the text from going to a second line. `overflow: hidden` hides what is past the edge of the box. `text-overflow: ellipsis` puts three dots at that edge. Take one away and the dots are gone.

**2. The summary: count the lines.** `text-overflow` works on one line only. For several lines the browser has a property that counts:

```css
.summary {
  display: -webkit-box;
  -webkit-box-orient: vertical;
  -webkit-line-clamp: 3;
  overflow: hidden;
}
```

The names look old because they are. All of today's browsers still read them, but `-webkit-line-clamp` needs the first two lines beside it. We also write the new name, `line-clamp`, for later browsers.

A summary with one line stays one line high. Three is a limit, not a height.

**3. The word with no space.** A line normally breaks at a space. The hashtag has none, so it runs past the edge, and now `overflow: hidden` hides its end without any dots. `overflow-wrap: anywhere` lets the browser break such a word when there is no other way.

## Is it right to cut?

The full text is still in the HTML, so a screen reader reads all of it. For people who see the page, give a way to the whole story, such as a link. Never cut a price, a date or a warning.

## Common mistakes

- **Dots without a cut.** `text-overflow: ellipsis` without `overflow: hidden` does nothing, and the headline runs over the next card.
- **`height: 72px` for the summary.** The long ones look right. "Nine runs in the last over." gets two empty lines.
- **`max-height: 72px` alone.** The text stops after three lines, but no dots tell the reader that there is more.
- **Only testing normal words.** One web address or one hashtag is enough to break a card.

## The whole solution

[[code-tabs]]
