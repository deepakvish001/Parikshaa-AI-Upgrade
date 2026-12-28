## The idea

So far you changed elements that were already on the page. Now you make new ones. It always goes in two steps: **make** the element, which nobody sees yet, then **put** it somewhere on the page.

## Step by step

**1. Make a token.** `document.createElement("li")` gives an empty `li`. Fill it like any other element:

```js
const token = document.createElement("li");
token.className = "token";
```

The two `span` elements are made in the same way. `token.append(numberPart, namePart)` puts them inside. Both adding functions need a token, so this work goes into one helper, `makeToken`, that returns it.

**2. Put it in its place.** `append` adds after the last child, `prepend` before the first:

```js
queue.append(token);  // the end
queue.prepend(token); // the front
```

There are two more places worth knowing. `other.before(token)` puts it right in front of any element you have found, for example in front of token 6. `other.replaceWith(token)` puts it there and takes `other` out.

**3. Let the first one go.** `queue.querySelector(".token")` finds the first token, or gives `null` when there is none. Read the number **before** you take the token out:

```js
const first = queue.querySelector(".token");
if (first === null) return;
now.textContent = `Token ${first.querySelector(".number").textContent}, please come in`;
first.remove();
```

**4. The text for an empty queue.** After a call, look whether a token is left. After an adding, there is always one, so `empty.hidden = true`.

## Common mistakes

- **One element for all tokens.** If `createElement` stands outside the function, there is only one `li`. An element can be in one place only, so the second `append` moves it instead of adding another.
- **`queue.firstChild`.** The line break after `<ol id="queue">` in the HTML is a child too, a piece of text. The first press removes that and no patient. `firstElementChild` skips such text.
- **Showing the text but never hiding it.** Then "Nobody is waiting" stands under a full queue.
- **No check for `null`.** One press more than there are patients, and the script stops with an error.

## The whole solution

[[code-tabs]]
