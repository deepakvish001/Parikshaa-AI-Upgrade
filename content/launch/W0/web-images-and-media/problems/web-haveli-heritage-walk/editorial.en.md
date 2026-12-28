## The idea

A picture and its caption are one thing. On the screen we see it, because they stand close together. In the HTML we have to say it: **`<figure>` holds the thing, `<figcaption>` holds its words.** Then the two texts, caption and `alt`, share the work.

## Step by step

**1. One box for each stop.** The `div` says nothing. A `<figure>` says: this belongs together, and it has a caption.

```html
<figure>
  <img id="gate" src="gate.svg" width="800" height="600" alt="Stone gate with a pointed arch between two round towers">
  <figcaption>Built in 1742 by Rani Kamla, so that grain carts could be counted.</figcaption>
</figure>
```

The caption must be a direct child of the figure, as its first or its last part.

**2. Share out the two texts.** Everybody reads the caption. Only those who do not get the picture meet the `alt`. So the caption adds the year and the builder, and the `alt` tells what the eye would see. Read them one after the other: together they should make sense, without saying anything twice.

**3. Two pictures, one story.** "Then and now" is a comparison. Both pictures sit in one figure, each with its own `alt`, and the one caption speaks for both.

**4. Leave the decoration alone.** The ornament shows nothing that needs a caption. A figure around it would only announce something that is not there.

## Common mistakes

- **The caption under the figure.** As a `<p>` after `</figure>` it is just the next paragraph.
- **The caption copied into the `alt`.** Listeners hear the story twice, and still do not know what the gate looks like.
- **A figure for each half of a comparison.** Then the caption belongs to one half only.
- **A figure for every picture.** It is for content you would point to, not for icons and borders.

## The whole solution

[[code-tabs]]
