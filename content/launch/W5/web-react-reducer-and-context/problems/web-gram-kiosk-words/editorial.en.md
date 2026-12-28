## The idea

The whole state is two small values: the language and the look. All else follows from them: the words, the `lang`, the colours, which button is pressed. So keep only these two, in `Kiosk`, and let every part ask for them through a context.

## Step by step

**1. The page's settings.** `Kiosk` holds both states and gives them, with their setters, to all that stands in it. The element around the page gets `lang` and `data-look`. The style sheet does the colours.

**2. One part in the other language.** `OtherLanguage` reads the settings around it and passes them on, with one of them changed:

```tsx
const around = useSettings();
const lang: Lang = around.lang === "en" ? "hi" : "en";
<SettingsContext value={{ ...around, lang }}>…</SettingsContext>
```

`...around` keeps the look. The visitor's screen needs no second state: its language follows from the page's. Its own `lang` tells a screen reader to change the voice there.

**3. The word.** Three small questions, one after the other:

```tsx
const word = words[lang][key] ?? words.en[key];
const text = typeof word === "string" ? word : n === 1 ? word.one : word.other;
return n === undefined ? text : text.replaceAll("{n}", String(n));
```

Look for the word first, and only then for its form. So a missing word with a number in it falls back to English with the right English form.

**4. The switches show the state.** `aria-pressed={one.lang === lang}` and `checked={look === "night"}` are read from the settings, so they cannot disagree with the page.

## Common mistakes

- **A new object with a fixed look in `OtherLanguage`.** By day all looks right. At night the visitor's screen still says day.
- **`key={lang}` on the page "so that it draws again".** React throws the old page away, and the count of papers with it. A new context value is enough to draw again.
- **`replace("{n}", …)`** changes the first `{n}` only.
- **`n > 1` for the second form.** English says 0 papers.
- **The finished words in state.** Then two things must be kept in step. A text that follows from the language is worked out while drawing.

## The whole solution

[[code-tabs]]
