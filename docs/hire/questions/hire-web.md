# HTML, CSS and JavaScript: 22 questions

**Waiting for the owner's reading: not in the Library.** Made from `packages/api/src/content/library/` by `scripts/library-pages.mjs`: change them there.

### 1. HTML (easy)

Clicking the word "Phone" should put the cursor in the box, and a screen reader should read the word when it reaches the box. Which does both?

1. ✅ `<label for="p">Phone</label> <input id="p">`
   *`for` names the `id` of the box, and that ties the two together.*
2. `<label name="p">Phone</label> <input name="p">`
   *A box's `name` is what its value is sent under. It ties no label to it.*
3. `<span id="p">Phone</span> <input for="p">`
   *`for` belongs on the label, and a `span` is no label.*
4. `<input placeholder="Phone">`
   *There is no word to click, and the hint is gone once someone types.*

<sub>web-label-click. Seen to be so in Chromium, by hand (29 Dec 2026).</sub>

### 2. JavaScript (easy)

What does `console.log("5" + 3 - 1)` print?

1. `7`
   *`+` with a text on one side joins; it does not add.*
2. `531`
   *Only `+` joins. `-` has no meaning for texts, so it turns "53" into a number.*
3. ✅ `52`
   *"5" + 3 is the text "53", and "53" − 1 is the number 52.*
4. `NaN`
   *That comes when a text cannot be read as a number. "53" can.*

<sub>web-plus-minus. Worked out again by a program (node).</sub>

### 3. CSS (easy)

How many pixels wide is this box on the page, from the outer edge of one border to the outer edge of the other? Nothing else sets its size.

```css
.card {
  width: 200px;
  padding: 20px;
  border: 2px solid;
}
```

Answer: **244**

Unless told otherwise, `width` is the width of what is inside. The padding and the border come on top, on both sides: 200 + 2 × 20 + 2 × 2 = **244**.

200 is right with `box-sizing: border-box`. 222 counts one side only.

<sub>web-box-width. Seen to be so in Chromium, by hand (29 Dec 2026).</sub>

### 4. JavaScript (easy)

What does this give?

```js
[3, 8, 12].filter((n) => n > 5).map((n) => n / 4)
```

1. `[8, 12]`
   *This is what `filter` hands on; `map` still has to divide.*
2. `[0.75, 2, 3]`
   *This divides all three. 3 is not more than 5, so `filter` leaves it out.*
3. `[true, true]`
   *`filter` uses the answer to choose; it hands on the numbers themselves.*
4. ✅ `[2, 3]`
   *8 and 12 are kept, and each is divided by 4.*

<sub>web-filter-map. Worked out again by a program (node).</sub>

### 5. HTML (easy)

Inside a sign-in form, `<button>Show password</button>` sends the form when it is clicked. What stops that?

1. Giving the button an `id`
   *An `id` is a name for it. It changes nothing in what it does.*
2. ✅ Writing `<button type="button">`
   *A button in a form is `type="submit"` unless it says otherwise. `type="button"` does only what a script gives it to do.*
3. Moving the button above the password box
   *It sends the form from anywhere inside it.*
4. Writing `<button type="reset">`
   *That empties the form of what was typed.*

<sub>web-button-sends. Seen to be so in Chromium, by hand (29 Dec 2026).</sub>

### 6. JavaScript (medium)

What does this print?

```js
const a = { seats: 1 };
const b = { seats: 1 };
const c = a;
c.seats = 9;
console.log(a === b, a.seats);
```

1. ✅ `false 9`
   *`===` asks whether two names mean the same object, and `b` is another one. `c` is `a` itself, so the change shows.*
2. `true 9`
   *It would be false even before the change: two objects that look alike are still two.*
3. `false 1`
   *`const c = a` copies no object. Both names mean one.*
4. An error: `c` is a `const`
   *`const` keeps the name on its object. What is in the object may change.*

<sub>web-same-object. Worked out again by a program (node).</sub>

### 7. JavaScript (medium)

In what order are the words printed?

```js
async function pay() {
  console.log("counting");
  await null;
  console.log("paid");
}
pay();
console.log("next customer");
```

1. counting, paid, next customer
   *There is nothing to wait for, but `await` steps out of the function all the same.*
2. next customer, counting, paid
   *An async function begins at once when it is called, up to its first `await`.*
3. counting, next customer; "paid" is never printed
   *Nobody waits for `pay()`, and it goes on to its end all the same.*
4. ✅ counting, next customer, paid
   *`pay` runs to its `await` and hands back. The rest of it waits until the code that is running has ended.*

<sub>web-after-await. Worked out again by a program (node).</sub>

### 8. CSS (medium)

The link is inside an element with the id `menu` and the classes `nav` and `wide`. What colour is it?

```css
#menu a { color: red; }
.nav.wide a { color: blue; }
a { color: green; }
```

1. Blue
   *Two classes are more than one, but any number of classes is less than one id.*
2. ✅ Red
   *The rule with an id is the more specific one, wherever it stands.*
3. Green
   *The last rule wins only among rules that are equally specific.*
4. The browser's own link colour
   *All three rules match the link, so one of them is used.*

<sub>web-id-wins. Seen to be so in Chromium, by hand (29 Dec 2026).</sub>

### 9. JavaScript (medium)

What does `[40, 9, 100, 25].sort()` give?

1. `[9, 25, 40, 100]`
   *`sort((a, b) => a - b)` gives this.*
2. `[100, 40, 25, 9]`
   *`sort` goes upwards, whichever way it compares.*
3. ✅ `[100, 25, 40, 9]`
   *Without a function, `sort` compares the items as texts: "100", "25", "40", "9", by their first character.*
4. `[40, 9, 100, 25]`
   *It does sort. It would leave them only if they were in order already.*

<sub>web-sort-numbers. Worked out again by a program (node).</sub>

### 10. JavaScript (medium)

A shopper asks for a discount of 0. What does this print?

```js
const discount = 0;
console.log(discount || 10, discount ?? 10);
```

1. ✅ `10 0`
   *`||` moves on from anything that counts as false, and 0 does. `??` moves on only from `null` and `undefined`.*
2. `0 10`
   *The two the other way round.*
3. `0 0`
   *`||` does not keep a 0.*
4. `10 10`
   *`??` does keep a 0: it is a value, not a missing one.*

<sub>web-zero-or. Worked out again by a program (node).</sub>

### 11. JavaScript (medium)

A search box asks the server at every key. It should ask once, 300 ms after the person stops typing. What should each key do?

1. Start a new 300 ms timer that asks
   *Each key's timer runs out in its turn, so there are as many requests as before, only later.*
2. Ask only if 300 ms have passed since the last request
   *It asks while the person is still typing, and may miss the last letters.*
3. Wait 300 ms in a loop, and then ask
   *The page is frozen while the loop runs, and it still asks for each key.*
4. ✅ Stop the timer that is running, and start a new one of 300 ms that asks
   *Only the last key's timer is left to run out. This is called debouncing.*

<sub>web-wait-for-typing. Worked out again by a program (node).</sub>

### 12. JavaScript (medium)

This gives every row of a list a click. Rows added to the list later do nothing when clicked. What is the simplest way to have it work for all, now and later?

```js
for (const row of document.querySelectorAll("#orders li"))
  row.addEventListener("click", open);
```

1. Run the loop again after each row is added
   *The new row works, and `open` must be the very same function each time, or the old rows get it twice. There is a simpler way.*
2. ✅ Put one listener on `#orders`, and see from `event.target` which row was clicked
   *A click goes up from the row to the list, so one listener on the list hears every row, whenever it came.*
3. Use `getElementsByTagName`, whose list keeps itself up to date
   *The list does. The loop has run once, though, and nothing gives the new rows a listener.*
4. Put the script at the end of the page
   *The first rows would work, as they do now. Later ones are still not there when it runs.*

<sub>web-new-rows. Seen to be so in Chromium, by hand (29 Dec 2026).</sub>

### 13. CSS (medium)

Two paragraphs stand one under the other in a plain block, with nothing between them. The first has `margin-bottom: 30px` and the second `margin-top: 20px`. How many pixels are between them?

Answer: **30**

In a plain block, the margins of two blocks that meet one above the other become one, as large as the larger: **30**.

50 is what a flex or a grid box would give, where margins are not joined. 25 is the average, which CSS never takes.

<sub>web-stacked-gap. Seen to be so in Chromium, by hand (29 Dec 2026).</sub>

### 14. CSS (medium)

A plain block, `.note`, has `z-index: 999` and is still covered by another element that has `position: relative; z-index: 1`. Both are in the same ordinary block. What is the likely reason?

1. 999 is more than `z-index` allows
   *Far larger numbers are allowed.*
2. The other element comes later in the page
   *That settles it between two with the same `z-index`. Here they are not compared at all.*
3. ✅ `.note` has no `position`, so its `z-index` does nothing
   *`z-index` works on elements that are positioned, or that are items of a flex or grid box. `position: relative` is enough.*
4. `z-index` needs a unit, such as `999px`
   *It is a plain number. With a unit the line would be thrown away.*

<sub>web-z-ignored. Seen to be so in Chromium, by hand (29 Dec 2026).</sub>

### 15. HTML (medium)

A wavy line under a heading is there only for looks, as an `<img>`. What should its `alt` be?

1. `alt="image"`
   *A screen reader says it is an image already, and someone would stop to hear a word that tells nothing.*
2. `alt="A blue wavy line under the heading"`
   *It is true, and of no use to someone who came for the page's words.*
3. No `alt` at all
   *Many screen readers then read out the file's name.*
4. ✅ `alt=""`
   *An empty `alt` says that the picture can be passed over.*

<sub>web-plain-picture. Checked by reading only.</sub>

### 16. CSS (medium)

How many columns does this grid have when it is 650 pixels wide? It has no gap, and plenty of items.

```css
grid-template-columns: repeat(auto-fill, minmax(200px, 1fr));
```

Answer: **3**

As many columns of at least 200 pixels as fit: 650 ÷ 200 is 3 and something, so **3**. The 50 pixels left are shared among them.

4 would need 800 pixels: a column is never made narrower than its least width.

<sub>web-grid-columns. Seen to be so in Chromium, by hand (29 Dec 2026).</sub>

### 17. JavaScript (hard)

This is in a module. What happens on the last line?

```js
const shop = {
  name: "Tara Stores",
  greet() { return `Welcome to ${this.name}`; },
};
const greet = shop.greet;
greet();
```

1. It gives "Welcome to Tara Stores"
   *`this` is set by how a function is called, not by where it was written. `shop.greet()` gives this.*
2. ✅ It stops with a `TypeError`
   *Called by itself, the function has no `this`: it is `undefined` in a module, and `undefined.name` is a TypeError. `shop.greet.bind(shop)` keeps it.*
3. It gives "Welcome to undefined"
   *This is what an old script can give, where `this` falls back to the window. A module has no such fallback.*
4. It gives "Welcome to greet"
   *`this` is never the function itself.*

<sub>web-lost-this. Worked out again by a program (node).</sub>

### 18. JavaScript (hard)

`fetchBill()` gives a promise that fails. What does `await load()` do?

```js
async function load() {
  try {
    return fetchBill();
  } catch {
    return "no bill";
  }
}
```

1. ✅ It fails with `fetchBill`'s error
   *The promise is handed out before it fails, so the `try` is over by then. `return await fetchBill()` would wait inside it, and `catch` would see the failure.*
2. It gives "no bill"
   *It would with `return await`.*
3. It gives a promise that has to be awaited once more
   *What an async function returns is waited for: a promise inside a promise never comes out.*
4. It never ends
   *The failure comes through like any other.*

<sub>web-missed-catch. Worked out again by a program (node).</sub>

### 19. JavaScript (hard)

A page shows a visitor's comment with `box.innerHTML = comment`. Someone writes this comment:

```html
<img src=x onerror="alert(1)">
```

What happens to those who read it, and what should the line be?

1. Nothing: a browser runs no script that comes in by `innerHTML`
   *That is true of a `<script>` element. It is not true of `onerror` and its like.*
2. Their browser runs the code; take out every `<script>` before showing it
   *There is no `<script>` in this one, and the ways to write such a thing are many.*
3. ✅ Their browser runs the code; use `box.textContent = comment`
   *The picture cannot be loaded, so its `onerror` runs as the page's own code. `textContent` shows what was written, letter by letter, and makes no elements of it.*
4. They see a broken picture and no more; nothing needs to change
   *They do see it, and its `onerror` runs as well.*

<sub>web-comment-script. Seen to be so in Chromium, by hand (29 Dec 2026).</sub>

### 20. JavaScript (hard)

This is in a module. What does it print?

```js
const menu = Object.freeze({ open: true, prices: { tea: 10 } });
menu.prices.tea = 12;
console.log(menu.prices.tea);
```

1. `10`
   *`freeze` holds the object it is given. `prices` is another object, and nobody froze it.*
2. Nothing: it stops with a `TypeError`
   *`menu.open = false` would do that in a module. The line changes `prices`, not `menu`.*
3. `undefined`
   *`tea` was there and still is.*
4. ✅ `12`
   *`menu` cannot be given another `prices`, but the `prices` it has can be changed inside.*

<sub>web-frozen-menu. Worked out again by a program (node).</sub>

### 21. JavaScript (hard)

A page loads three panels with `await Promise.all([news(), prices(), weather()])`. `prices()` fails and the other two would succeed. The page should still show those two. What is true?

1. `Promise.all` gives the two results, with `undefined` in the place of the third
   *It gives all of the results or none.*
2. ✅ `Promise.all` fails; `Promise.allSettled` waits for all three and says how each went
   *One failure is enough to fail the whole of `Promise.all`. With `allSettled` the page can show those that came.*
3. `Promise.all` fails, and stops the other two requests
   *It does fail, but it stops nothing. The others go on, and nobody looks at what they bring.*
4. `Promise.race` should be used: it gives those that succeed
   *It gives the first to finish, one only, and that may be the failure.*

<sub>web-one-of-three. Worked out again by a program (node).</sub>

### 22. CSS (hard)

Three boxes stand in a flex row 600 pixels wide, with no gaps. Each has `flex-basis: 100px`, and nothing inside them needs more. Their `flex-grow` is 1, 2 and 0. How many pixels wide is the second?

Answer: **300**

The three take 100 pixels each, and 300 are left over. These are shared as 1 : 2 : 0, so the second gets 200 more: 100 + 200 = **300**.

400 shares out all 600 as 1 : 2. That is what `flex-basis: 0` with no width for the third would give.

<sub>web-shared-room. Seen to be so in Chromium, by hand (29 Dec 2026).</sub>
