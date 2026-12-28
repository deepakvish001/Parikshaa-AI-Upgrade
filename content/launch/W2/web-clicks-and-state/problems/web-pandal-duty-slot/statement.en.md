Asha helps at the puja pandal tonight and may take **one** duty. The header, the card of the duty and her badge all show it. **Write `script.js`** so that the three always agree.

Each card is a button `.slot` with `data-place`, `data-time` and `data-needs`, the number of people still needed (Asha not counted).

**A click**

- On a card: this is her duty now. She gives up any other one.
- On the card of her own duty, or on `#drop` in the header: she has no duty any more.

**The page**

| | with a duty | without |
|---|---|---|
| `#chip` | `Gate, 4 pm to 6 pm` | `No duty yet` |
| `#summary` | `On duty at: Gate, from 4 pm to 6 pm` | `Pick a duty to get your badge` |
| `#drop` | shown | `hidden` |

- Her card has `aria-pressed="true"`, every other card has `aria-pressed="false"`. The two cards for the Gate are two different duties.
- `.need` in a card says `Needs 2`. On her own card it is one less, with `Full` for `Needs 0`. When she gives the duty up, the old number is back.

**Example.** The prasad counter needs 1. Asha takes it, and its card says `Full`. Then she clicks the shoe stand, which needs 3: that card says `Needs 2`, and the prasad counter says `Needs 1` again.
