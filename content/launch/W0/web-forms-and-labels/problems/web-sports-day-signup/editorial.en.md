## The idea

Two questions decide the kind of box. "Which **one**?" needs radio buttons: a new choice takes the old one away. "Which **ones**?" needs checkboxes: each is a small yes or no of its own, and the others do not care.

## Step by step

**1. Change the type, give each a value.** All five share `name="event"`, because they answer the same question. The value tells them apart:

```html
<label class="lane"><input type="checkbox" name="event" value="long-jump"> Long jump</label>
<label class="lane"><input type="checkbox" name="event" value="kho-kho"> Kho-kho</label>
```

When two are ticked, the form sends `event=long-jump&event=kho-kho`. A box without a tick sends nothing at all. A ticked box with no value sends only `event=on`, and the teacher cannot tell which event it is.

**2. Tick one at the start.** Write `checked` on the rope:

```html
<input type="checkbox" name="event" value="tug-of-war" checked>
```

The word alone is enough. It only sets how the box starts; the child can still untick it.

**3. Name the group.** The question belongs to all five boxes, so it goes in the `<legend>` of a `<fieldset>`. Most screen readers say it when a person comes into the group: "Choose your events, 100 m race, checkbox".

**4. Keep the parents' yes outside.** It answers another question. It has its own `name`, and it stands after the `<fieldset>`:

```html
<label class="promise"><input type="checkbox" name="consent" value="yes"> My parents have said yes</label>
```

Inside the group it would sound like a sixth event.

## Common mistakes

- **`checked="false"`.** This ticks the box! For such an attribute only one thing counts: is it there or not. To have no tick, leave the word out.
- **Radio buttons for "choose any".** The second choice removes the first.
- **No values.** The page looks finished, but the office gets `on`, `on`, `on`.
- **The question in a bold paragraph.** The boxes then have names, but the group has none.

## The whole solution

[[code-tabs]]
