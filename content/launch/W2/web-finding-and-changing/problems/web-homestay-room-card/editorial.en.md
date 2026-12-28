## The idea

An element is also an object. Many of its attributes can be read and set as properties of that object: `picture.alt`, `call.href`, `book.disabled`. The card's own `data-` attributes are waiting in one place, `card.dataset`. So the function only carries facts from one object to the others.

## Step by step

**1. Read the card.** `dataset` has one property for each `data-` attribute, without the `data-`:

```js
const room = card.dataset;
room.name;     // data-name
room.perNight; // data-per-night
```

A property cannot be written with a dash, so `per-night` becomes `perNight`: the dash goes, the next letter is a capital.

**2. Fill in the texts, the `alt` and the link.**

```js
picture.alt = room.view;
price.textContent = `₹${room.perNight} a night`;
call.href = `tel:${room.phone}`;
```

**3. Is the room full?** Everything in `dataset` is text, also the numbers. The text `"0"` counts as true in an `if`, so turn it into a number first:

```js
const isFull = Number(room.beds) === 0;
```

**4. Say it both ways.** `disabled` and `hidden` are properties that take `true` or `false`. Set them every time:

```js
book.disabled = isFull;
full.hidden = !isFull;
```

## Common mistakes

- **`setAttribute("disabled", false)`.** In HTML the attribute works by being there; its value does not matter. `disabled="false"` is still disabled, so no room can be booked.
- **`!room.beds`.** It is true only for an empty text. `"0"` is not empty, and the full room can be booked.
- **Only the full case.** `if (isFull) { book.disabled = true; }` never opens the button again. After the Apple loft every room looks full.
- **`room["per-night"]`.** There is no such property, and the price reads `₹undefined a night`.

## The whole solution

[[code-tabs]]
