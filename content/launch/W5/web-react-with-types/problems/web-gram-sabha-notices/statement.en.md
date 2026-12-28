A gram panchayat puts its notices on a page. So far a card shows only its title. **Write `Notice` and the type of its props in `notice.tsx`.** The other files are fixed.

| Prop | What it is | On the card |
|---|---|---|
| `title` | text | the `h2`, as now |
| `kind` | `"meeting"`, `"camp"` or `"water"`, nothing else | one more class on the `article`: `notice camp` |
| `seats` | a number, may be left out | a `p` with the class `seats`: `Seats left: 12` |
| `children` | what stands inside, may be left out | in a `div` with the class `details` |

- `title` and `kind` are always given. No other props.
- `0` seats are seats too: `Seats left: 0`. Without `seats` there is no such line.
- Inside stands anything a page can show: text, a number (also `0`), one element or several.

**The types count.** `uses.tsx` holds uses that must be right and uses that must be refused; both count. Submit does not pass with a type error. Not allowed: `any`, `@ts-ignore`, `as unknown`, `as never`.

**Example.** `<Notice title="Eye camp" kind="camp" seats={12}>At the school, from 9 am.</Notice>` shows its title, `Seats left: 12` and the text. `No water on Tuesday` shows only its title.
