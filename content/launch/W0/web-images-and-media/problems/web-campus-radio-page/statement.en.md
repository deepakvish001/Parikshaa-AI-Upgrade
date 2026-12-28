Imli Radio puts its sound and its film on the page as bare links. Farida cannot hear, and Joseph uses a screen reader: both miss half the page. **In `index.html`, turn the two links into players, and give words to everyone who needs them.**

**Episode 12.** In place of the link, one `<audio>` with `controls` and two `<source>`:

| `src` | `type` |
|---|---|
| `episode-12.mp3` | `audio/mpeg` |
| `episode-12.ogg` | `audio/ogg` |

After the player comes a link `Read episode 12` to the file `transcript.txt`.

**The tour.** In place of the link, one `<video>` with `controls`, `width="640"` and `height="360"`. Its file is `tour.mp4`. Inside it stands one `<track>`:

- `kind="captions"`, `srclang="en"`, `label="English"`
- `src="tour.vtt"`, and `default`, so that the captions are on from the start

**The two frames.** Each `<iframe>` gets its own `title`:

- class `map`: `Map to the studio`
- class `week`: `Programme of the week`

Nothing starts by itself: no `autoplay`. The sound, film and caption files are not recorded yet, so the players stay empty here. Your HTML is what is judged.

Example: Joseph now hears "Programme of the week, frame" and knows whether to go in.
