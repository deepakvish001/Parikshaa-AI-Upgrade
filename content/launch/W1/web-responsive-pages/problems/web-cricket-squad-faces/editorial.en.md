## The idea

An `img` is two things: a **frame**, and a **picture inside it**. First give all frames the same shape. Then say how the picture sits in the frame. For a face "fill it and cut the rest" is right. For a logo "show all of it" is right.

## Step by step

**1. The frame.** The width comes from the column, the height from the shape:

```css
.face {
  width: 100%;
  height: auto;
  aspect-ratio: 4 / 5;
}
```

`height: auto` matters. The HTML has `height="600"`, which counts as a height, and with a width and a height given there is nothing left for `aspect-ratio` to decide.

**2. The picture in the frame.** Now the frames are equal, but the photos are pulled to fit. The default is `fill`, and it does not care about shape:

```css
.face {
  object-fit: cover;
}
```

`cover` makes the photo just large enough to leave no gap, keeps its shape, and cuts what stands out.

**3. What to keep.** The cut is equal on both sides, so a tall photo loses its top, and there is the head. `object-position` says which part stays:

```css
.face {
  object-position: top;
}
.face.at-left {
  object-position: left top;
}
```

`top` means the middle from left to right, and the upper edge. A wide photo is cut only at the sides, so for Farida the word `left` does the work.

**4. The logos.** A sponsor's name must not be cut:

```css
.logo {
  object-fit: contain;
}
```

`contain` makes the logo as large as it can be while all of it is seen. The space that is left shows the white background.

## Common mistakes

- **Only the frame.** Without `object-fit` Anjali becomes short and wide.
- **`cover` without a position.** Most cards look fine, so it is easy to miss. Tenzin has lost her head.
- **One rule for every `img`.** Then the logos are cut as well, and "Dhavala Milk" loses both ends.
- **A height in pixels.** `375px` is right for one column width. On a phone the frame is thin and high, and the coach gets a strip.

## Good to know

- `scale-down` is like `contain`, but never enlarges a picture beyond its own size.
- Photos from people come in every shape. Choose the position by looking at each one. A class such as `at-left` for the exception is honest and easy to read.
- Cutting happens only on the screen. The browser still loads the full photo.

## The whole solution

[[code-tabs]]
