In the langar hall people walk along the dishes. The order changes before each meal, also by keyboard, also by helpers who listen to the page. **Make `ServingLine` in `serving-line.tsx` work.** The other files are fixed. Keep the button names and the class `dish-name`.

| On a dish | What happens |
|---|---|
| `Earlier`, `Later` | one place up, one place down |
| `ArrowUp`, `ArrowDown` on either button | the same |
| `Home`, `End` on either button | to the first place, to the last place |

- **Each move is heard**: `Kheer is now 4 of 5`.
- **No room to move?** Nothing moves, and `Roti is already first` or `Kheer is already last` is heard, **each time**, also twice in a row.
- Nothing else is said.
- **The focus** stays on the same button of the same dish. No button is ever disabled.

**What is heard.** `ear.ts` is a small model of a screen reader. It hears only live regions (`role="status"`, `role="alert"` or `aria-live`) that were on the page **before** the words came, and it lists each line of text that is added or changed in them.

Submit does not pass with a type error.

**Example.** Press `Earlier` for Kheer: Roti, Dal, Rice, Kheer, Kadhi. The box `What is heard` lists `Kheer is now 4 of 5`. The focus is still on Kheer's `Earlier`.
