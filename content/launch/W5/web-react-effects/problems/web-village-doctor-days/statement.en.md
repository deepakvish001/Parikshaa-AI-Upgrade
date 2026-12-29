**Repair the component `DoctorDays` in `doctor-days.tsx`.** You pick a village, and the page calls there to ask when a doctor sits. Some villages answer late, so the page often shows the wrong one. The other files are fixed. Keep the labels, the id `status` and the class `day`.

Only the **newest call** counts. `#status` always speaks of the village that is picked now:

- before any choice: `Pick a village`
- until the newest call is answered: `Waiting for Sitapur…`, and no day is on the page
- answered: `Sitapur, from call 2`, and each entry of `days` with the class `day`
- answered, but `days` is empty: `No doctor in Kheri this week, from call 2`
- the line broke: `The line to Sitapur broke`, and no day

An answer or a broken line of an **older** call changes nothing, whenever it comes. Pick Rampur, then Sitapur, then Rampur again: that is a new call, and the first call to Rampur is old.

**You decide who answers.** Each open call has two buttons in the panel **Phone line**.

Submit does not pass with a type error.

**Example.** Pick Rampur, then Sitapur. Press `Call 2: Sitapur answers`: `Sitapur, from call 2`. Now press `Call 1: Rampur answers`: the page stays as it is.
