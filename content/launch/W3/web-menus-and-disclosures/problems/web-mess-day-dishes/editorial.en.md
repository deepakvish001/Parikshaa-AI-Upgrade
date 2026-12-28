## The idea

"One open at a time" tempts us to keep one variable, `current`, for the open day. The pin breaks that. Now two, three or five days can be open, and which ones close depends on each day itself. So do not remember a day. **Ask every day**: are you pinned? If not, close.

## Step by step

**1. The page holds the state.** Each day already says if it is open and if it is pinned. Two small functions read that, and two write it:

```js
const isOpen = (day) => !day.querySelector(".dishes").hidden;
const isPinned = (day) => day.querySelector(".pin").getAttribute("aria-pressed") === "true";
```

This also explains why Monday needs no special line. It is open in the HTML, and the script sees it.

**2. Closing means two things.** A closed day has no pin, whoever closed it. Put that rule where the closing happens:

```js
function setOpen(day, open) {
  day.querySelector(".toggle").setAttribute("aria-expanded", String(open));
  day.querySelector(".dishes").hidden = !open;
  if (!open) setPinned(day, false);
}
```

**3. The button of a day.** First the easy case: an open day closes, and we are done. Otherwise go over all days, close each one without a pin, and open this one last:

```js
for (const other of days) {
  if (!isPinned(other)) setOpen(other, false);
}
setOpen(day, true);
```

Days that are closed already are closed once more. That changes nothing, and the code needs no extra question.

**4. The pin button changes only the pin.** It does not touch any other day. That is why, after you take a pin away, two days without a pin can stand open together. The next opening closes them both.

Could `<details name="week">` do this without a script? No. It gives one open at a time, but it knows no exception.

## Common mistakes

- **Remembering the last opened day.** Pin Monday, open Tuesday, take Monday's pin away, open Friday. The variable knows Tuesday only, and Monday stays open for ever.
- **Leaving the pin on a closed day.** It opens again later and is pinned, though nobody asked for that now.
- **Closing a day when its pin goes.** The dishes vanish under the user's finger.
- **`aria-expanded` changed only on the clicked button.** The days that closed by themselves still say "expanded".

## The whole solution

[[code-tabs]]
