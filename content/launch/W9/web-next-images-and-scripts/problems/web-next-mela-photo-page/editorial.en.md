## An import that knows its size

`import potter from "./potter.svg"` does not give you the drawing. It gives a small object with the file's final address, its width and its height, read when the site is built. `Image` takes the object as `src` and writes both numbers on the `<img>`. Nobody types them, so nobody types them wrongly, also when the file is changed next week.

The style sheet then says `width: 100%` and `height: auto`. With the two numbers the browser works out the height from the shape, before one byte of the picture has come. The captions stand in their final place from the start.

One size for all four is the usual slip. It looks fine at the desk, where the files arrive at once. On a slow phone the tall potter pushes the text down while somebody reads it.

## The first now, the others later

`Image` is lazy unless told otherwise. That is right for pictures far down, and wrong for the one on the first screen: a lazy picture has to wait until the browser has worked out the layout. So the first one gets `loading="eager"`. `fetchPriority="high"` goes further and puts it before other files. Alone it does not help much, because it does not switch lazy loading off.

If every picture is urgent, none is. Four eager pictures share one thin line, and the first comes later than before.

[[code-tabs]]

Older articles use `priority`. Since version 16 it is deprecated: write `loading="eager"` with `fetchPriority="high"`, or `preload` when the browser should learn of the picture already in the page's head.
