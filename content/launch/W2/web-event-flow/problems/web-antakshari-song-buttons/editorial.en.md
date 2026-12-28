## The idea

A click lands on the **smallest** element under the finger. Here that is the name, the film or a part of the badge, hardly ever the button. The event then goes up through the parents, and so your listener on the button hears it. So an event knows two elements:

- `event.target` is where the click landed.
- `event.currentTarget` is the element whose listener is running now.

The data is on the button, so the second one is the one you want.

## Step by step

**1. One listener on each button.**

```js
songs.forEach((button) => {
  button.addEventListener("click", (event) => choose(event.currentTarget));
});
```

`choose(button)` would do the same: inside the loop, `button` is that very element.

**2. Read the facts.** `data-song` in HTML is `dataset.song` in the script:

```js
const { song, film, next } = chosen.dataset;
```

**3. Mark one, unmark the rest.** Go through all six and compare each with the chosen one. The comparison gives `true` or `false`, and `String` turns it into the text an attribute needs:

```js
songs.forEach((button) => button.setAttribute("aria-pressed", String(button === chosen)));
```

A second click on the same song gives the same result, so that rule needs no code.

## Common mistakes

- **Reading `event.target`.** The name has no `data-song`, so the line says `Now singing: undefined (undefined)`. With `Enter` it works, because then the target is the button itself. That is why this bug hides so well.
- **One step up with `parentElement`.** Right for the name and the film. In the badge the click lands on the letter, and one step up is only the `svg`.
- **Forgetting the old mark.** After three songs, three buttons are marked.
- **Switching the mark on and off.** The second click on a chosen song then takes its mark away, while the line still names it.

## The whole solution

[[code-tabs]]
