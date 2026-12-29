**Make the component `MeterSlip` work in `meter-slip.jsx`**: it works out an electricity slip from two meter readings. A unit costs ₹8, and every slip has ₹50 fixed. Now it does not calculate. The other files are fixed. Keep the labels and the ids `units`, `amount` and `note`.

Both fields are empty at the start. The slip changes with every key. Units are the present reading minus the last one.

| The fields | `#units` | `#amount` | `#note` |
|---|---|---|---|
| one or both are empty | `–` | `–` | `Write both readings` |
| present is below last | `–` | `–` | `Present reading is below the last one` |
| all other cases | `140` | `₹1170` | `Slip is ready` |

- **Empty is not 0.** A field that is emptied stays empty, and no `0` appears in it.
- **`0` is a real reading.** A new meter starts there. When both readings are the same, `0` units make `₹50`.
- Zeros in front change nothing: `0450` is 450.

Readings are whole numbers. The dash `–` stands in the starter, so you can copy it.

**Example.** Last reading `4380`, present reading `4520`: `140` units, `₹1170`, `Slip is ready`.
