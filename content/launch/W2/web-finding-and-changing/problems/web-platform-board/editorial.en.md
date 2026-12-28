## The idea

To change something on a page, a script always does two things: it **finds** the element, and then it **changes** it. Here you do that three times.

## Step by step

**1. Find.** `document` is the whole page. `document.querySelector` takes a selector, written just as in CSS, and gives back the first element that fits:

```js
const time = document.querySelector("#time");
```

`time` is now the element itself, not a copy. What you do to it happens on the page. If nothing fits, you get `null`, and the next line stops with an error. So check the spelling and the `#` first.

**2. Change.** `textContent` is the text inside an element. Give it a new value and the old text is gone:

```js
time.textContent = train.time;
```

**3. Repeat.** Do the same for `#train-name` and `#platform`. An unknown platform needs no extra code: `train.platform` is `""`, and putting `""` into an element empties it.

You never wait for the button yourself. `page.js` calls `showTrain` with the next train, and your lines run again.

## Common mistakes

- **`.time` for `#time`.** A dot looks for a class. The station clock has the class `time`, so the clock changes and the board does not.
- **`+=` for `=`.** The first train looks right. The second one is joined to it: `14:2014:45`.
- **Keeping the text, not the element.** `let time = document.querySelector("#time").textContent` copies the text into a variable. Changing that variable does not touch the page.
- **`if (train.platform)` around the last line.** For a train without a platform nothing is written, so the platform of the train before stays. People would walk to the wrong place.

## The whole solution

[[code-tabs]]
