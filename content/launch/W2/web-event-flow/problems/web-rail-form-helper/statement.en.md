**Write `script.js`** so that a railway complaint form shows where the person is and helps with that part.

The locked page has three parts, `#journey`, `#trouble` and `#person`. Each is a `<fieldset class="part">` with fields, a `.help` text, and two short texts, `.state` and `.visits`.

**When focus comes into a part from outside**

- The part gets class `here`, and its `.help` loses `hidden`.
- `.visits` counts it: `Visits: 1`, next time `Visits: 2`. Each part counts for itself.

**While focus moves inside the same part**, nothing changes. `Where is my PNR?` belongs to its part like any field.

**When focus leaves the part**

- Class `here` goes, and `.help` has `hidden` again.
- `.state` says `Finished`, or `Not finished` if a field with `required` is empty or holds only spaces. Before that it says `Not started`.

A click on an empty place or plain text takes focus away from every field. Then it has left the part too.

**Example.** Click into `PNR number`, then `Coach and berth`: the first part says `Visits: 1` and still `Not started`. Now click into `Your name`: the first says `Not finished`, its help is gone, and the third shows its own.
