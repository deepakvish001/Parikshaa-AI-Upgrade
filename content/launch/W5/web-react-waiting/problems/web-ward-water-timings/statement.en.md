The water office answers slowly, and sometimes not at all. Now the page says that no supply is planned before anybody has asked. **Change `ward-timings.tsx`**: ask `getTimings(ward)` and show what is true at that moment. The other files are fixed.

At any time **exactly one** of these four stands in the panel:

- **No answer yet:** an element with `role="status"` that says `Asking the water office…`
- **The promise failed:** an element with `role="alert"` that says `Could not get the timings.`
- **The answer is an empty list:** an element with the class `empty` that says `No supply is planned in this ward today.`
- **The answer has rows:** `<SupplyList rows={rows} />`, the list that is ready for you.

The page gives your component another `key` for every ward. So each ward is a fresh start: you never have to clear away the last one.

To look at the waiting text at leisure, tick **Hold the answers** in the Practice line under the panel and choose a ward. **Let them through** sends the answers on.

Submit does not pass with a type error.

**Example.** Ward 4 shows the waiting text and then three rows. Ward 9 ends with the `empty` text. Ward 12 ends with the `alert`, and nothing else is in the panel.
