**Write `script.js`** so that a click on a song puts it on the page.

The page has six buttons `.song`, each with a letter badge, the song's name and its film. The same facts are on the button itself: `data-song`, `data-film` and `data-next`, the letter the next song must start with. You cannot change `index.html`.

**After a click on a song**

- `#now` says which song it is, in this form: `Now singing: Imli Ka Ped (Gaon No. 9). Next letter: D`
- That button has `aria-pressed="true"`, the other five `aria-pressed="false"`. `style.css` colours by this.

**It does not matter where in the button the click lands:** badge, name, film or empty space. `Enter` on a button chooses its song too.

A click on the chosen song changes nothing.

**Example.** The page opens with `Pick the first song`. Click the words `Imli Ka Ped`: the line appears, and only that button is marked. Then click `Dhaba 52`: the line says `Now singing: Lassi & Ladaai (Dhaba 52). Next letter: I`, and the mark has moved.
