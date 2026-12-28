People read this page in the hall by day, under a lamp in the evening, and in bed at night. They should choose their light once, not at every visit. **Write `script.js`** so that the page remembers it.

The page has three radio buttons, **Day**, **Lamp** and **Night**, with the values `day`, `lamp` and `night`. The CSS already has the colours for all three.

**When a reader chooses a light:**

- `<html>` gets that value as its `data-theme` attribute, for example `data-theme="lamp"`.
- The same word is saved in `localStorage` under the key `reading-light`. The panel "Saved on this phone" shows the raw saved text.

**When the page opens:**

- The saved light is set: the `data-theme` of `<html>` **and** the chosen radio button.
- If nothing is saved, the light is `day`. Opening the page saves nothing by itself.

In Studio's preview, saved things last only until the page is opened again. Submit really leaves through the link "Hall rules" and comes back.

**Example.** A reader chooses Night: `data-theme` is `night` and the panel shows `night`. After a look at the hall rules, the page is still dark, with Night chosen.
