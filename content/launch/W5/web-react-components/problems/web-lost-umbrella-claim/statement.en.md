People claim their things at a station's lost and found desk. The page, `desk.tsx`, is ready and keeps which thing is being claimed. **Write the component `ClaimBox` in `claim-box.tsx`.** The other files are fixed. Each row has its own `ClaimBox`:

| Prop | Meaning |
|---|---|
| `thing` | for example `Black umbrella` |
| `open` | the page wants the box open |
| `onClose()` | tells the page: closed without a claim |
| `onClaim(name)` | tells the page the owner; the page then sets `open` to false |
| `rest` | a ref to the page's heading |

- **The open box** has the role `dialog`. Its name is `Claim: Black umbrella`, by `aria-labelledby` or `aria-label`. It is **modal**: nothing behind it takes the focus.
- **At each opening** the field `Name of the owner` is empty and has the focus. No old message shows.
- **`Give it`**, or `Enter` in the field, claims the thing. With an empty name, or only spaces, the box stays open, a `role="alert"` says `Write a name first`, and the field has the focus.
- **`Not now` and `Escape`** close the box.
- **After closing**, the focus is on the button that opened the box, or on `rest` if that button is gone.
- All this works again and again.

Submit does not pass with a type error.

**Example.** Claim the umbrella for `Asha`: the row says `Given to Asha`, and the heading has the focus.
