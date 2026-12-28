## The idea

A tap lands on something small, but the question is about something bigger: which berth is this part of? Elements stand inside one another. So walk **outwards** from the spot until a berth is reached. If none comes, the tap was somewhere else.

## Step by step

**1. From the spot to the berth.** `closest` does this walk. It looks at the element itself first, then at the one around it, then at the next:

```js
const berth = spot.closest(".berth");
if (berth === null) return;
```

It does not matter how deep the spot lies. When nothing fits up to the top of the page, `closest` gives `null`.

**2. May Harish have it?** `matches` asks an element whether a selector fits it, and answers `true` or `false`:

```js
if (berth.matches(".booked")) { … }
if (berth.matches(".ladies .berth")) { … }
```

The second selector has a space in it: "a berth somewhere inside `.ladies`". The class stands on the bay, not on the berth. Ask for `.booked` first, because the ladies' bay has taken berths too.

**3. Move the mark.** Find the old one, if there is any, before you set the new one:

```js
const old = document.querySelector(".berth.mine");
if (old !== null) old.classList.remove("mine");
berth.classList.add("mine");
```

If someone taps their own berth again, the class goes and comes back at once.

**4. The title of its bay.** First out, then in: `berth.closest(".bay")` is the bay around this berth, and `querySelector` on it searches only inside that bay.

## Common mistakes

- **`spot.parentElement`.** It goes exactly one step. That is right for the number, but a line inside the bed is two steps deep.
- **No check for `null`.** A tap on the floor stops the script with an error.
- **`spot.matches(".booked")`.** The class is on the berth. A tap on its number gets past the question, and a taken berth is given away.
- **`document.querySelector(".bay-title")`.** It always finds the first title, so every berth is in Bay 1.

## The whole solution

[[code-tabs]]
