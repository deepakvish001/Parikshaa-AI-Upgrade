**Write `script.js`** so that the header, the duty card and the badge always agree. Asha may take **one** duty.

Each card is a button `.slot` with `data-place`, `data-time` and `data-needs`, the number of people still needed (Asha not counted).

**A click**

- On a card: this is her duty now. She gives up any other.
- On the card of her own duty, or on `#drop` in the header: she has no duty.

**The page**

| | with a duty | without |
|---|---|---|
| `#chip` | `Gate, 4 pm to 6 pm` | `No duty yet` |
| `#summary` | `On duty at: Gate, from 4 pm to 6 pm` | `Pick a duty to get your badge` |
| `#drop` | shown | `hidden` |

- Her card has `aria-pressed="true"`, every other has `aria-pressed="false"`. The two cards for the Gate are two different duties.
- `.need` in a card says `Needs 2`. On her own card it is one less, with `Full` for `Needs 0`. When she gives up the duty, the old number is back.

**Example.** The prasad counter needs 1. She takes it: `Full`. Then she clicks the shoe stand, which needs 3: it says `Needs 2`, and the prasad counter says `Needs 1` again.
