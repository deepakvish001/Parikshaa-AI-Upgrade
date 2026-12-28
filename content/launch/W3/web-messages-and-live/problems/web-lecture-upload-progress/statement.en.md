Farhan sir uploads his lectures over a slow line. The bar shows each step. A listener wants to know too, but not eight times. **Write `script.js`.** The other files are fixed, and both live regions are in the HTML.

**The upload.** `startUpload(name, report)` comes from `upload.js`. After each part it calls `report({ percent, state })`. Here a click on `Send next part` sends one part. `What is heard` lists what a screen reader would say.

**A click on `Upload`** starts the recording chosen in `#lecture`:

- `#bar` goes to `0`, `#percent` to `0%`, and `#trouble` is emptied.
- `#said` says `Uploading Physics lecture 4`, with the chosen name.

**Each report** sets the `value` of `#bar` and the text of `#percent`, like `40%`. What is said:

| `state` | What is said |
|---|---|
| `"sending"` | `#said` says `25% sent`, `50% sent` or `75% sent` when that mark is reached or passed; else nothing changes |
| `"done"` | `#said` says `Physics lecture 4 is uploaded` |
| `"failed"` | `#said` is emptied and `#trouble` says `Maths lecture 9 stopped at 55%` |

- A step that passes two marks says only the higher one.
- A lost part is sent again, so `percent` can go down. In one upload no mark is said twice, and no lower mark after a higher one.
- Each new upload begins with fresh marks.

**Example.** Chemistry goes `15`, `60`, `90`, `100`. After `Uploading Chemistry lecture 2` one hears `50% sent`, `75% sent`, `Chemistry lecture 2 is uploaded`.
