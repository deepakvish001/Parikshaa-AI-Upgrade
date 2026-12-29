**`index.html` me dono saade links ko player banao, aur jise shabd chahiye use shabd do.**

**Episode 12.** Link ki jagah ek `<audio>`, `controls` ke saath, aur usme do `<source>`:

| `src` | `type` |
|---|---|
| `episode-12.mp3` | `audio/mpeg` |
| `episode-12.ogg` | `audio/ogg` |

Player ke baad ek link `Read episode 12`, jo file `transcript.txt` par jaaye.

**Tour.** Link ki jagah ek `<video>`, `controls`, `width="640"` aur `height="360"` ke saath. Iski file `tour.mp4` hai. Andar ek `<track>`:

- `kind="captions"`, `srclang="en"`, `label="English"`
- `src="tour.vtt"`, aur `default`, taaki captions shuru se chaalu hon

**Dono frames.** Har `<iframe>` ko apna `title` do:

- class `map`: `Map to the studio`
- class `week`: `Programme of the week`

`autoplay` nahi. Sound, film aur caption files abhi bani nahi hain, isliye players khaali rahenge; jaanch tumhare HTML ki hoti hai.

Example: ab screen reader "Programme of the week, frame" bolta hai.
