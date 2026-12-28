## The idea

Without a style sheet, `<strong>` and `<b>` are both bold, and `<em>` and `<i>` are both slanted. So why four tags? Because two of them carry a **meaning** and two are only **looks**. The meaning stays when the looks change: in a new style, or in a program that reads the page aloud.

| Tag | It says |
|---|---|
| `<strong>` | important, serious or urgent |
| `<em>` | the voice leans here |
| `<b>` | look here, but it is not more important |
| `<i>` | another kind of text: a title, another language |

## Step by step

**1. What costs the exam?** The gate and the phone. Only these two are `<strong>`. Our style makes them red, and they work because the rest is quiet.

**2. Where does the voice lean?** Move the stress and the sentence changes:

```html
<p>Write <em>your</em> roll number on it.</p>
<p>Write your <em>roll number</em> on it.</p>
```

The first says: not your friend's. The second says: not your name. That is the work of `<em>`.

**3. The rest are names and new words.** `BluePoint` and `OMR sheet` get `<b>`. The novel and the Latin words get `<i>`. Read them aloud: your voice stays flat.

## Common mistakes

- **`<b>` for a warning.** It looks right today, but nothing in the page says that it matters.
- **`<i>` for a stressed word, or `<em>` for a book.** They look alike, but only one is about the voice.
- **`<strong>` on everything.** When eight things are important, nothing is.
- **Any of the four for a title.** A title is a heading, `<h2>` or `<h3>`.

## When you are in doubt

Ask what is lost if the style goes away. If a warning or a stress is lost, take `<strong>` or `<em>`.

## The whole solution

[[code-tabs]]
