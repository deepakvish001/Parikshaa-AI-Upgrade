Sundarpur clinic me log kaagaz ka token lekar intezaar karte hain. Desk par teen buttons hain, par abhi kuch nahi hota. **`script.js` me teeno functions likho** taaki page ki queue chale.

Har token list `#queue` ka ek `li` hai. Jo teen pehle se hain, wo aise dikhte hain:

```html
<li class="token"><span class="number">4</span><span class="name">Meena</span></li>
```

- `addToken(number, name)` isi roop ka naya token queue ke **end** me lagata hai.
- `addUrgent(number, name)` naya token **sabse aage** lagata hai, baaki sabse pehle. Uske `li` par `token` ke saath class `urgent` bhi hai.
- `callNext()` pehla token queue se nikaalta hai. Tab board `#now` kehta hai, jaise `Token 4, please come in`. Queue khaali ho to `callNext()` kuch nahi badalta aur koi error nahi deta.

Text `#empty` (`Nobody is waiting`) attribute `hidden` se chhupa hai. Jab bhi queue khaali ho use dikhao, aur koi aaye to phir chhupao.

`page.js` tumhare functions tab bulata hai jab koi `Give a token`, `Urgent patient` ya `Call next` dabata hai. `number` text hai, kyunki urgent tokens ke number `U1`, `U2` jaise hain.

**Example.** Queue 4, 5, 6 hai. `Give a token` se 4, 5, 6, 7 ho jaati hai. `Urgent patient` se U1, 4, 5, 6, 7. `Call next` U1 ko nikaalta hai, aur board kehta hai `Token U1, please come in`.
