## Idea

Route ya to khula hai ya band. Page par teen cheezein ye dikhati hain: list, attribute `aria-expanded` aur button ke shabd. Ye kabhi alag baat nahi keh sakti. Isliye har click inme se **ek** se haalat poochhta hai, aur phir **teeno** likhta hai.

## Kadam-kadam

**1. Ek hi card ke andar raho.** Saare routes par ek-ek karke chalo. `document.querySelector` poore page me dhoondhta hai, par `route.querySelector` sirf us card me:

```js
for (const route of routes) {
  const button = route.querySelector(".toggle");
  const stops = route.querySelector(".stops");
```

Har chakkar ke apne `button` aur `stops` hote hain, aur us chakkar me bana listener unhe saath rakhta hai. Isliye ek card doosre ko chhoo nahi sakta.

**2. Abhi ki haalat poochho.** `stops.hidden` asli `true` ya `false` hai, text nahi. List hidden hai to ye click use kholta hai:

```js
const open = stops.hidden;
```

`open` batata hai ki click ke **baad** route kaisa hona chahiye.

**3. Usse teeno likho.**

```js
stops.hidden = !open;
button.setAttribute("aria-expanded", String(open));
button.textContent = open ? "Hide stops" : `Show ${count} stops`;
```

`aria-expanded` un logon ke liye hai jo page ko sunte hain. Unka screen reader button ke naam ke saath "expanded" ya "collapsed" bolta hai. Button ka chhota teer bhi isi ke hisaab se ghoomta hai.

**4. Stops gino.** `stops.querySelectorAll("li").length` har card ke liye sahi hai, tab bhi jab agle saal koi naya stop jude.

## Aam galtiyan

- **Andaaze se shuru karna.** `let open = false` route 27 ke liye galat hai, jo shuru se khula hai. Pehla click use dobara "kholta" hai, aur insaan ko kuch hota nahi dikhta. Haalat page se padho, ya variable ko page se set karo.
- **`aria-expanded` bhoolna.** Dekhne me sab theek hai, par stops khule hone par bhi drishtiheen insaan "collapsed" sunta hai.
- **Poore page me dhoondhna.** Listener me `document.querySelectorAll(".stops")` ho to ek click har route ko kholta ya band karta hai.
- **`Show 6 stops` haath se likhna.** Ye sirf route 12 ke liye sahi hai.

## Poora solution

[[code-tabs]]
