## The idea

"A picture for small screens" can mean two things. Either the **same picture** should come in a lighter file, or a **different picture** should be shown. For the first you give the browser facts and it chooses. For the second you choose.

## Step by step

**1. The banner: you choose.** A wide drawing made narrow is only small. So phones get a drawing of another shape, with the train close up:

```html
<picture>
  <source media="(max-width: 600px)" srcset="banner-tall.svg">
  <img class="banner" src="banner-wide.svg" alt="...">
</picture>
```

The browser reads from the top, takes the first `<source>` whose `media` is true, and uses its file **in the same `<img>`**. If none is true, the `src` of the `<img>` stays. So the class and the `alt` belong on the `<img>`; a `<picture>` alone shows nothing.

**2. The bridge: the browser chooses.** `srcset` says how many pixels wide each file is. `sizes` says how wide the place on the page is:

```html
srcset="bridge-400.svg 400w, bridge-800.svg 800w, bridge-1600.svg 1600w"
sizes="(max-width: 600px) 100vw, 50vw"
```

**3. Do its sum once.** A phone is 360 px wide, so the place is `100vw`, 360 px. If its screen has 2 dots for each px, it needs 720. `bridge-800.svg` fits. On a laptop of 1200 px the place is `50vw`, 600 px. With 1 dot for each px the 800 file is again enough.

**4. Why say `sizes` at all?** The browser starts to fetch pictures before it knows the layout. Without `sizes` it takes `100vw`, and a laptop would fetch a file twice as wide as it needs.

## Common mistakes

- **`<source>` after the `<img>`.** The browser looks only at the sources before the `<img>`, so phones keep the thin strip.
- **`min-width` for `max-width`.** Then laptops get the tall picture. Test at 600 and at 601.
- **`400px` in `srcset`.** That is no valid width there, and the entry is thrown away.
- **`sizes` that does not match the CSS.** Nothing looks broken, but the wrong file is fetched.

Our files are SVG, which is sharp at every size, so that you can see the rule in small files. In real life `srcset` with `w` is for photos (JPEG, WebP, AVIF).

## The whole solution

[[code-tabs]]
