After the wedding the family sits with the shagun envelopes and thanks everyone. The filters can be set, but the list does not listen. **Change `register.jsx`, `filters.jsx` and `envelope-row.jsx`** so that they work together. The other files are fixed. Keep the texts, the labels, the class `name` and the id `summary`.

- An envelope is shown when it fits **all three** filters:
  - **Name**: the name contains the text. Capital or small letters do not matter, nor do spaces at the ends. Empty fits everyone.
  - **Side**: `All`, `Bride` or `Groom`.
  - **Only not thanked yet**: envelopes ticked **Thanked** are left out.
- **`#summary`** counts and adds up what is shown: `8 envelopes, ₹12,654`, or `1 envelope, ₹501`. When nothing fits it says `No envelope fits these filters`.
- **A tick on Thanked** counts at once. With **Only not thanked yet** on, that envelope leaves the list, and `#summary` follows.
- When the filters are off again, all envelopes are back in the order of `envelopes`, and each tick is still with the same person.

**Example.** Write `Joshi` in Name: `3 envelopes, ₹6,701`. Then choose `Groom`: Suresh Joshi and Nikhil Joshi, `2 envelopes, ₹5,601`.
