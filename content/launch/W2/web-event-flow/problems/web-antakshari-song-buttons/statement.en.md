The lights have gone, the family is on the terrace, and antakshari has begun. **Write `script.js`** so that a click on a song puts it on the page.

The page has six buttons `.song`. Each holds a round badge with a letter, the song's name and its film. The same facts are on the button itself: `data-song`, `data-film` and `data-next`, the letter the next song must start with. You cannot change `index.html`.

**After a click on a song**

- The line `#now` says which song it is, in this form: `Now singing: Imli Ka Ped (Gaon No. 9). Next letter: D`
- That button has `aria-pressed="true"`, and the other five have `aria-pressed="false"`. The colours in `style.css` follow this.

**It does not matter where in the button the click lands:** on the badge, on the song's name, on the film or on the empty space beside them. The keyboard works too: `Enter` on a button chooses its song.

A click on the chosen song changes nothing. It stays chosen.

**Example.** The page opens with `Pick the first song`. Click the words `Imli Ka Ped`: the line above appears, and only that button is marked. Then click `Dhaba 52`: the line says `Now singing: Lassi & Ladaai (Dhaba 52). Next letter: I`, and the mark has moved.
