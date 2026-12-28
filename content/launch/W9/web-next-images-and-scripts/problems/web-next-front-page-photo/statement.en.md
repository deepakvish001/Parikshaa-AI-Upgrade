Nadipur Today is a small news site for a river town. Its front page has a lead story about the river steps, but the photo is still missing.

**Put two pictures on the page, in `app/page.tsx`.** Use the `Image` component of `next/image` for both. The two boxes are there already, each with a comment that says what belongs in it.

| | The photo | The drawn line |
|---|---|---|
| Box | `<div className="photo">` | `<div className="divider">` |
| File | `public/photos/river-ghat.svg` | `public/drawings/river-line.svg` |
| `width` | `1200` | `600` |
| `height` | `800` | `24` |
| `alt` | `Broad steps going down to the river at sunrise` | empty, `alt=""` |

- A file in `public` is served from the start of the site. So `public/logo.svg` has the address `/logo.svg`.
- `alt` holds the words for a reader who cannot see the picture. The line is only there to look nice, so it has nothing to say.
- The caption under the photo stays as it is.

The style sheet is ready. It makes the photo as wide as its box, on a laptop and on a phone.

Example: a logo that is 80 wide and 40 high would be `<Image src="/logo.svg" width={80} height={40} alt="Nadipur Today" />`.
