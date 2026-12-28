At the sugar mill a scale in the road weighs each trolley of cane. The display and the slip desk stand on the page, but they show what the scale said when the page was drawn. **Make the parts in `weighbridge.tsx` follow the scale.** The other files are fixed. Keep the ids and the texts.

`scale.ts` gives you `read()`, a new object `{ kg, moving }` each time, and `subscribe(listener)`. It runs `listener` after each change and returns a function that ends this.

- `#kg`, `#quintals` and `#state` always fit the scale: `6100 kg`, `61 quintals`, `moving`. The state is `moving`, `empty` (0 kg) or `steady`.
- **Right from the start.** The scale clears yesterday's dust while the page opens, perhaps before you listen. The display says `0 kg` then, not `40 kg`.
- **Take the weight** works only while the state is `steady`, and is disabled otherwise. Each press adds a line to `#slips`: `Slip 1: 5860 kg`.
- **Put the display away** takes your component off the page. Then the scale says `Listeners: 0`. When it comes back, it shows the weight of now.

Submit does not pass with a type error.

**Example.** A trolley drives on: `3200 kg`, `moving`. The load settles twice: `5860 kg`, `58.6 quintals`, `steady`. Now the slip can be written.
