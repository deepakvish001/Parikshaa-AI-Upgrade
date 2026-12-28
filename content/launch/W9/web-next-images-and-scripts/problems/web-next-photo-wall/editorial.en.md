## The box decides, not the picture

Without a width and a height, `Image` can still be used: with `fill` it takes the size of its parent. For that it gets `position: absolute`, and an absolute element looks for the nearest parent that is positioned. The box needs `position: relative`.

Leave it out and nothing breaks loudly. The six pictures go past the box, past the list, up to the page itself, and lie on top of one another over the whole screen. Often only the last one is seen, and people start to look for the fault in the list.

## Cut or whole

A filled picture is stretched to the shape of the box, unless `object-fit` says otherwise. `cover` keeps the shape and cuts what is left over: right for a photo. `contain` keeps the shape and shows all of it: right for a poster, where the cut would take away the day or the place. The kind stands in the data, so the class comes from the data too.

## A variable is read where it is used

`--headline` gets its value once, on `:root`. A rule such as `h2 { font-family: var(--headline); }` asks for it **at the heading**. Inside the big screen, the nearest value is the one of that block, so its headings change without a rule of their own.

The trap is one step more on `:root`, such as `--title-font: var(--headline)`. That is worked out at the root, once, and what is handed down is the finished Georgia. The block changes `--headline`, and nobody asks for it any more.

[[code-tabs]]

At work the photos are large JPG files. Then `fill` goes together with `sizes`, which tells the browser how wide the box is, so that it fetches a small copy for a small box.
