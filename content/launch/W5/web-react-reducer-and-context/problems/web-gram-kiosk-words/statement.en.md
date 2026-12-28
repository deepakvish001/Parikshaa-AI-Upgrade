The kiosk at a village office speaks English and Hinglish, and has a day and a night look. The parts are ready in `office.tsx`, but the switches do nothing yet. **Write `kiosk.tsx` and `switches.tsx`.** Keep the exported names, classes and labels; the other files are fixed.

- **At first** the page is in English with the day look.
- **Switches.** The button of the page's language has `aria-pressed="true"`, the other `"false"`. The checkbox **Night look** is ticked at night.
- **`Kiosk`** draws the element with class `kiosk`. Its `lang` is `en` or `hi-Latn`, its `data-look` is `day` or `night`.
- **`OtherLanguage`** holds the visitor's screen: always the language the page does not have, in an element with class `other` and the right `lang`. The look is the page's.
- **`say(key, n)`** gives the text from `words.ts`. A missing word is taken from English. If a word has two forms, `one` is for exactly 1. Every `{n}` becomes the number.
- A switch changes words and colours only: the papers in the file stay.

Submit does not pass with a type error.

**Example.** Press **Hinglish**: the heading says `Gaon ka daftar`, the file `File me 1 kaagaz`, and the visitor's screen `1 paper in the file`. **Pension form** stays English, because nobody has written it in Hinglish.
