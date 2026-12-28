The dam's cameras send their pictures over a weak radio line, and it often breaks in the middle. In the folder lie half pictures that nobody can tell from good ones, and some have overwritten a good one. **Write `keep(source, name)` in `keep.js`.** `source` is the stream of a camera, `name` is the file for its picture.

**While the picture comes**, it is written to `<name>.part`, for example `photos/noon.jpg.part`. If there is a file `name` from before, it stays as it was.

**When all has come**, the file gets its real name, in place of an older one. No `.part` is left. Then the promise of `keep` is fulfilled.

**When something fails**, in the first moment or later:

- the promise is rejected with **that very error**: the camera's own, or the one of a file that cannot be written (`ENOENT` if its folder does not exist);
- no `.part` is left, and an older good `name` is untouched;
- the camera's stream and the file are closed.

**Example.** In `day.txt` the noon picture comes whole, and the line breaks after two pieces of the dusk picture. `node main.js day.txt` prints

```
photos/noon.jpg
  while it comes: noon.jpg.part
  kept
  photos: noon.jpg "The gate is shut."
photos/dusk.jpg
  while it comes: dusk.jpg.part, noon.jpg
  failed: LINE_BROKE
  photos: noon.jpg "The gate is shut."
```
