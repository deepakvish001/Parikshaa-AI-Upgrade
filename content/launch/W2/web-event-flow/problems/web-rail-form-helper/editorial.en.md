## The idea

Each part needs to know two moments: the focus arrives, the focus leaves. `focus` and `blur` tell only the field itself, because they do not bubble. Their twins `focusin` and `focusout` do bubble, so one pair of listeners on the `<fieldset>` hears all its fields.

But they come at every step from field to field, too. The question is always: does the other end of this step lie in the same part?

## Step by step

**1. Ask for the other end.** In `focusin`, `event.relatedTarget` is the element the focus comes from. In `focusout` it is the element the focus goes to. The same line stands in both:

```js
if (part.contains(event.relatedTarget)) return;
```

What comes after it runs only when someone really arrives or really leaves.

**2. Nowhere is `null`.** After a click on an empty place the focus goes to no element, and `relatedTarget` is `null`. `part.contains(null)` is simply `false`, so this counts as leaving without any extra test.

**3. One counter for each part.** `let visits = 0` stands inside the `forEach`, so every part has its own.

**4. Judge when leaving.** `every` asks whether each `[required]` field holds more than spaces. It works for the `<select>` too: `Choose one` has the value `""`.

## Common mistakes

- **`focus` or `blur` on the fieldset.** They never come, because the focus lands on the field inside. With `blur` for leaving, the first part stays marked for ever and is never judged.
- **Counting every `focusin`.** From `PNR number` to `Coach and berth` the page says `Visits: 2` instead of 1.
- **`event.relatedTarget.closest(…)`.** Fine from field to field, but `null` has no `closest`. A click on an empty place gives a `TypeError`, and the part stays marked.
- **Judging at every `focusout`.** `Not finished` appears after the first field, while the person is still working on the part.

## The whole solution

[[code-tabs]]
