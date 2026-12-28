## The idea

Two things are new here. The page must **wait** for a click, and it must **remember** something from one click to the next. For the first there is `addEventListener`. For the second a normal variable is enough, if it lives in the right place.

## Step by step

**1. Remember the place.** Do not keep the name, keep its number in the list. From the number you always find the next one.

```js
let place = 0;
```

This line stands outside the function. It runs once, when the page opens, and the variable stays alive as long as the page is open.

**2. Write what one click does.** Go one further, then change the sign:

```js
place += 1;
station.textContent = STATIONS[place];
```

**3. Stop at the end.** A list of 6 names has the places 0 to 5, so the last place is `STATIONS.length - 1`. If we are already there, `return` leaves the function before anything changes. The note is written when the new place is the last one, in the same click.

**4. Give the function to the button.**

```js
next.addEventListener("click", goOn);
```

Read it like this: "button, when a click comes, run `goOn`". The browser keeps the function and runs it later, once for every click. Enter and Space on the button count as a click too, so the keyboard works without any extra code.

## Common mistakes

- **Writing `goOn()` with brackets.** Brackets mean "run it now". The sign then moves when the page opens, and the button gets nothing to run.
- **`let place = 0` inside the function.** Each click starts again from 0, so the sign shows `Old Market` for ever.
- **No stop at the end.** `STATIONS[6]` does not exist, so the sign becomes empty.
- **The note one click late.** If you write it only when someone clicks *after* the last station, the people at `Airport` are not told to get down.

## The whole solution

[[code-tabs]]
