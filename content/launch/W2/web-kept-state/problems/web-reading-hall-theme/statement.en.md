**Write `script.js`** so that the page remembers the reader's light.

The page has three radio buttons, **Day**, **Lamp** and **Night**, with values `day`, `lamp` and `night`. The CSS has the colours.

**When a reader chooses a light:**

- `<html>` gets that value as its `data-theme` attribute, for example `data-theme="lamp"`.
- The same word is saved in `localStorage` under the key `reading-light`. The panel "Saved on this phone" shows the raw saved text.

**When the page opens:**

- The saved light is set: the `data-theme` of `<html>` **and** the chosen radio button.
- With nothing saved, the light is `day`. Opening the page saves nothing by itself.

In Studio's preview, saved things last only until the page is opened again. Submit really leaves through the link "Hall rules" and comes back.

**Example.** A reader chooses Night: `data-theme` is `night` and the panel shows `night`. After a look at the hall rules, the page is still dark, with Night chosen.
