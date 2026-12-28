Imli Radio ne apni recording aur film page par bas links bana kar daal di hain. Farida sun nahi sakti, aur Joseph screen reader chalata hai: dono se aadha page chhoot jaata hai. **`index.html` me dono links ko player banao, aur jise shabd chahiye use shabd do.**

**Episode 12.** Link ki jagah ek `<audio>`, `controls` ke saath, aur usme do `<source>`:

| `src` | `type` |
|---|---|
| `episode-12.mp3` | `audio/mpeg` |
| `episode-12.ogg` | `audio/ogg` |

Player ke baad ek link `Read episode 12`, jo file `transcript.txt` par jaaye.

**Tour.** Link ki jagah ek `<video>`, `controls`, `width="640"` aur `height="360"` ke saath. Iski file `tour.mp4` hai. Iske andar ek `<track>` ho:

- `kind="captions"`, `srclang="en"`, `label="English"`
- `src="tour.vtt"`, aur `default`, taaki captions shuru se chaalu rahein

**Dono frames.** Har `<iframe>` ko apna `title` do:

- class `map`: `Map to the studio`
- class `week`: `Programme of the week`

Kuch bhi apne aap na baje: `autoplay` nahi. Sound, film aur captions ki files abhi bani nahi hain, isliye yahan players khaali rahenge. Jaanch tumhare HTML ki hoti hai.

Example: ab Joseph ko "Programme of the week, frame" sunta hai, aur wo jaan leta hai ki andar jaana hai ya nahi.
