## Four facts for each picture

`Image` is the default export of `next/image`. Give it the address, the width, the height and the `alt`, and it draws an ordinary `<img>` with a few good habits added. For example, it loads a picture only when the reader comes near it.

The address is `/photos/river-ghat.svg`, without `public`. Everything in that folder is served from the start of the site.

## Why it wants the size

`width` and `height` do not say how big the photo looks. The style sheet does that: as wide as the box, the height to match. The two numbers tell the browser the **shape**, here three to two, before the file has arrived. So the browser keeps the right place free, and the text under the photo never moves.

Swap the numbers and nothing looks wrong on a fast laptop: once the file is there, its own shape wins. On a slow phone, a tall empty place shrinks to a wide one just when somebody is reading. That is why this mistake is often seen only by readers.

## What to write in alt

Describe the photo in a few words, and do not repeat the caption. A screen reader reads both, so the reader would hear the same sentence twice and still not know what is in the picture.

The drawn line has no meaning, so its `alt` is empty. Empty is not the same as missing. With `alt=""` a screen reader passes over the picture. With no `alt` at all it may read out the file name. Here TypeScript helps: `Image` without `alt` does not build.

[[code-tabs]]

At work the files are mostly photos in JPG, and `next/image` then also makes smaller copies for small screens. An SVG is a drawing that fits every size, so it is sent as it is.
