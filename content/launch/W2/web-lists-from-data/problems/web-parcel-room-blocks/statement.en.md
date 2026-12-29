**Write `script.js`** so that parcels are shown block by block and `Student name` (`#search`) filters them. `PARCELS` in `data.js` holds them in arrival order (fixed).

**A block.** `#blocks` has one `<section>` per block, A to Z. In it:

- An `<h2>` with name and number of parcels: `Ganga, 3 parcels`, or `Betwa, 1 parcel`.
- One `<p>` with their total weight: `0.6 kg`.
- One `<li>` per parcel, in arrival order: `Rohan Das 2.0 kg`.

Every weight has exactly one decimal.

**Search.** A parcel matches when the student's name contains the text. Capital letters and outer spaces do not matter; an empty search matches all. The page follows every key.

- Number and weight count only parcels **shown**.
- A block without a match is not on the page.
- If nothing matches, `#message` says `No parcel for "zoya"`: the text as typed, without outer spaces, always plain text, also for `<i>Asha</i>`. Otherwise `#message` is empty.

**Example.** For `meera` there are two blocks: `Ganga, 1 parcel` with `0.2 kg`, and `Kaveri, 1 parcel` with `0.1 kg`.
