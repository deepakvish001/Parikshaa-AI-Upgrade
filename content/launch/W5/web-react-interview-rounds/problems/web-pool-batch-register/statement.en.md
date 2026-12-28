The register of Nehru Park pool was written by hand for two batches. Now `batches.ts` has four, with other limits and ages. **Rebuild `register.tsx` and `batch-card.tsx` so that every batch in `batches` gets its own card, in that order.** The other files are fixed. The two cards of today show the markup: keep its labels, classes and button names, and its ids with the batch's `id` in front, such as `little-in`.

**In a card**

- Enter or Add adds a swimmer. Both fields are then empty and the focus is in Name.
- An empty name gives `Write a name`, an age outside the batch `Age must be 6 to 11`. The name is checked first, the focus goes to the wrong field, and the error goes with the next good Add. The other cards do not change.
- The first ones, up to `limit`, stand in `little-in`, the others in `little-wait`, in the order they came. The line says `2 of 2 swimming, 1 waiting`.
- After Take out, the first who waits moves up and the focus goes to the card's heading.

**Whole pool**

- `#whole` adds up all batches: `Whole pool: 5 swimming, 1 waiting`.
- Writing, adding and taking out in one batch draws no swimmer of another batch again. The meter below the register counts.

Submit does not pass with a type error.

**Example.** Add Asha 7, Bittu 9 and Chini 6 to Little fish: Chini waits, and the pool has `2 swimming, 1 waiting`. Take out Asha: Chini swims.
