Meera and Kabir send one card for two evenings. The paper is ready, but nothing is printed on it. **Build the card in `card.jsx` from four parts, and write one of them, `Blessing`, in `blessing.jsx`.** The other files are fixed.

A file hands its components out in one of two ways, and the import must match:

- `export default function Couple()` in `couple.jsx`: one main thing. Import it without braces: `import Couple from "./couple";`
- `export function DateLine()` and `export function Venue()` in `details.jsx`: several things by name. Import them in braces, spelled the same: `import { DateLine, Venue } from "./details";`

**`Blessing`** draws one element with the class `blessing` and the text `With the blessings of Dadi and Nani`. Choose either way to export it.

**`Card`** shows each part once, inside the `invite` element that is there already. From top to bottom: `Blessing`, `Couple`, `DateLine`, `Venue`. A component may use other components: write `<Couple />` where that part goes.

The buttons `Wedding` and `Reception` are given. They change what the three given parts print, so do not type their texts yourself.

**Example.** The card says, from the top: `With the blessings of Dadi and Nani`, then the names Meera and Kabir, then `Friday, 12 December`, then `Shanti Garden`. After `Reception` the date is `Sunday, 14 December` and the place `Kshipra Hall`.
