The hostel's parcel room is full. **Write `script.js`** so that the parcels are shown block by block and the field `Student name` (`#search`) filters them. The parcels are in `PARCELS`, in `data.js`, in the order they arrived (a fixed file).

**A block.** `#blocks` has one `<section>` for each block, from A to Z. In it:

- An `<h2>` with the name and the number of parcels: `Ganga, 3 parcels`, or `Betwa, 1 parcel`.
- One `<p>` with their weight together: `0.6 kg`.
- One `<li>` for each parcel, in order of arrival: `Rohan Das 2.0 kg`.

Every weight has exactly one decimal.

**The search.** A parcel matches when the student's name contains the text. Capital letters and outer spaces do not matter; an empty search matches all. The page follows every key.

- Number and weight count only the parcels **that are shown**.
- A block without a match is not on the page at all.
- If nothing matches, `#message` says `No parcel for "zoya"`: the text as typed, without outer spaces, and always plain text, also for `<i>Asha</i>`. Otherwise `#message` is empty.

**Example.** For `meera` there are two blocks: `Ganga, 1 parcel` with `0.2 kg`, and `Kaveri, 1 parcel` with `0.1 kg`.
