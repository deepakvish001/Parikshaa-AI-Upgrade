A harbour office shows its tides day by day, Monday to Friday. Now the table vanishes at every step, and a late answer can win. **Change `tide-page.tsx`.** Keep the id `tides` and the buttons' texts.

- **First opening.** `Opening the tide book…` stands in `#tides` until Monday is there.
- **Going to another day.** The old day stays on the page until the new one is there. Then heading and table change together. In the meantime `#tides` has `aria-busy="true"` and the page says, for example, `Fetching Tuesday…`. Afterwards both are gone.
- **The buttons count from the day you went to last**, even if it is still on its way. **Next day** twice is two days further. Previous day is disabled on Monday, Next day on Friday.
- **Only the day you went to last may appear**, whatever order the answers come in.
- **A day you have seen comes at once**, without a new request. Ask only for days the user goes to.

The practice line holds every answer until you let it through, and counts the requests. Submit does not pass with a type error.

**Example.** On Monday you press Next day. Monday's table stays, with `Fetching Tuesday…`. Let the answer through: Tuesday, high tide at `11:08 am`. Previous day shows Monday at once, still with `Requests: 2`.
