## The idea

A screen reader reads what the focus is on. A message somewhere else on the page is not noticed, unless its element is a **live region**. The reader watches such an element from the moment it finds it, and speaks when the text inside changes. So the region must come first and the words later.

## Step by step

**1. Put both regions in the HTML, empty.**

```html
<p id="done" role="status"></p>
<p id="problem" role="alert"></p>
```

`role="status"` is polite: the reader finishes its sentence and then speaks. `role="alert"` is assertive: it cuts in. Use the second one only when waiting would hurt. A refused booking is such a case, because the person may already be leaving the page.

**2. Give each kind of news one function.**

```js
function tellDone(text) {
  tries = 0;
  problem.textContent = "";
  done.textContent = text;
}
```

The other region is emptied at the same place where this one speaks. So two messages that disagree can never stand together. Emptying a region is silent.

**3. Make the same message new.** A region is heard when its text **changes**. If the second refusal has the very same words, many readers say nothing, and the person thinks the button is broken. A number that means something solves it:

```js
function tellProblem(reason) {
  tries += 1;
  done.textContent = "";
  problem.textContent = `Try ${tries}: ${reason}`;
}
```

Bookings have their own number already, so two bookings for one consumer also differ. Some pages empty the region and fill it a moment later. That needs a timer, and it is easy to get wrong.

## Common mistakes

- **Making the region together with the message.** The reader never saw it empty, so for many readers there was no change. The screen looks perfect, and the box `What is heard` stays quiet.
- **Hiding the region until it is needed.** With `hidden` or `display: none` it is not there for the reader. Leave it in the page; an empty paragraph disturbs nobody.
- **`role="alert"` for everything.** Then good news also cuts into the sentence being read. Soon nobody listens.
- **Tries that never go back.** After a booking, a new mistake is a first try again.

## The whole solution

[[code-tabs]]
