## The idea

Build everything first, where nobody sees it, and change the page once. The template saves you from making each element by hand, and `textContent` makes sure that a text stays a text.

## Step by step

**1. Copy the empty notice.** `template.content` holds what stands in the `<template>`. There is only one of it, so take a copy. The `true` means "with everything inside":

```js
const card = template.content.querySelector(".notice").cloneNode(true);
```

**2. Fill in the copy.** `querySelector` also works inside one element:

```js
card.classList.add(notice.kind);
card.querySelector(".words").textContent = notice.words;
```

`textContent` puts in characters. `innerHTML` would read the same characters as HTML, and that is right only for HTML you wrote yourself.

**3. Collect the cards.** A `DocumentFragment` is a container that is not on the page:

```js
const cards = document.createDocumentFragment();
for (const notice of list) cards.append(makeNotice(notice));
```

**4. Change the wall once.** When a fragment is put on the page, its children go in and the fragment itself does not. `replaceChildren` takes the old notices out in the same change:

```js
wall.replaceChildren(cards);
```

With an empty list the fragment is empty, and so is the wall. No `if` is needed. An array works too: `wall.replaceChildren(...list.map(makeNotice))`.

## Common mistakes

- **`innerHTML` for people's words.** `<b>last</b>` turns bold and the signs disappear. Worse, a stranger could type HTML that runs a script in the page of every reader.
- **`wall.append` inside the loop.** The notices are right, but the wall changes once for each of them.
- **`wall.textContent = ""` and then `append`.** On the first call the wall was empty already, so it counts 1. From the second call on it counts 2.
- **No `cloneNode`.** The first notice takes the original out of the template. For the second there is nothing left, and the script stops with an error.

## The whole solution

[[code-tabs]]
