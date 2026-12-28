## The idea

A page forgets everything when it is left. `localStorage` does not: it keeps text under a name, for this site, on this phone. So there are two moments to write for. **When the reader chooses**, set the light and save the word. **When the page opens**, read the word and set the light again.

Setting the light is the same work both times, so it gets one function.

## Step by step

**1. One function sets the whole light.** The colours hang on `data-theme`, and the radio must agree with them:

```js
function setLight(name) {
  document.documentElement.dataset.theme = name;
  for (const light of lights) light.checked = light.value === name;
}
```

`document.documentElement` is the `<html>` element, and `dataset.theme` writes the attribute `data-theme`.

**2. Save when a choice is made.** A radio button sends `change` when it becomes the chosen one, by mouse or by arrow key:

```js
light.addEventListener("change", () => {
  setLight(light.value);
  localStorage.setItem(KEY, light.value);
});
```

**3. Read when the page opens.** On the first visit there is nothing under the key, and `getItem` gives `null`. The `??` puts `day` in its place:

```js
setLight(localStorage.getItem(KEY) ?? "day");
```

This line stands at the end of the file, outside every listener, so it runs once at each opening.

## Common mistakes

- **Saving but never reading.** The panel shows `night`, all looks well, and the next visit is bright white again. Saving is only half of remembering.
- **Bringing back the colours but not the radio.** The page is dark while the control says Day.
- **No default.** Without `?? "day"` the first visitor gets `data-theme="null"`.
- **Writing on `<body>`.** The CSS looks for the attribute on `<html>`, so nothing changes.

## The whole solution

[[code-tabs]]
