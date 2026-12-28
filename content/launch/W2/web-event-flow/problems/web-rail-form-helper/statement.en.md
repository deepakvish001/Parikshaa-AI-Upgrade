On a shaky berth, people lose their place in the railway's complaint form. **Write `script.js`** so that it shows where they are and helps with that part.

The locked page has three parts, `#journey`, `#trouble` and `#person`. Each is a `<fieldset class="part">` with its fields, a `.help` text, and two short texts, `.state` and `.visits`.

**When the focus comes into a part from outside**

- The part gets the class `here`, and its `.help` loses `hidden`.
- `.visits` counts it: `Visits: 1`, next time `Visits: 2`. Each part counts for itself.

**While the focus moves inside the same part**, nothing changes. `Where is my PNR?` belongs to its part like any field.

**When the focus leaves the part**

- The class `here` goes, and `.help` has `hidden` again.
- `.state` says `Finished`, or `Not finished` if a field with `required` is empty or holds only spaces. Before that it says `Not started`.

A click on an empty place or on plain text takes the focus away from every field. Then it has left the part too.

**Example.** Click into `PNR number`, then into `Coach and berth`: the first part says `Visits: 1` and still `Not started`. Now click into `Your name`: the first part says `Not finished`, its help is gone, and the third part shows its own.
