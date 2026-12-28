## The idea

A picture has a size of its own. We do not want to give it a new size. We only want to set a **limit**: never wider than the column. Everything below that limit stays as it is.

## Step by step

**1. Set the limit.** 100% is the width of the parent, here `.photo`:

```css
.photo img {
  max-width: 100%;
}
```

The stepwell is 960 px wide, so in a column of 343 px it stops at 343 px. The coin is 180 px wide. It never reaches the limit, so nothing happens to it.

**2. Let the height follow.** The HTML says `height="640"`, and the browser treats that as a height from CSS. The width became 343 px, but the height is still 640 px: the picture is squashed. Give the height back to the browser:

```css
.photo img {
  max-width: 100%;
  height: auto;
}
```

Now the browser works it out from the shape: 343 × 640 / 960 is about 229 px.

## Common mistakes

- **`width: 100%`.** This is a size, not a limit. The big pictures look right, but the coin is pulled up from 180 px to the whole column. A photo pulled up like that looks blurred.
- **No `height: auto`.** The pictures fit, but all of them are thin and tall.
- **`overflow: hidden` on `.photo`.** The page stops scrolling, because the right part of each picture is cut away.
- **One fixed height for all.** The row looks tidy, but the small coin is stretched or the high gate loses its top.

## Why width and height stay in the HTML

It is tempting to delete the two attributes. Keep them. From `width="960" height="640"` the browser knows the shape **before** the picture has arrived, and it keeps the right space free. Without them the space is 0 px high at first, and the text jumps down when the picture comes. On a slow connection the reader loses the line.

## The next step

A phone still downloads the big file and only draws it small. With `srcset` you list several sizes of the same photo, and `sizes` says how wide it will be drawn; the browser picks the file. `picture` goes further: it can give a phone a differently cut photo, or offer a newer file format first. The two lines of CSS stay the same.

## The whole solution

[[code-tabs]]
