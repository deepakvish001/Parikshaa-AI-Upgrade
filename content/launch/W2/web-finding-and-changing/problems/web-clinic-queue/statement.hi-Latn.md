**`script.js` me teeno functions likho** taaki clinic ki token queue chale.

Har token list `#queue` ka ek `li` hai, aisa:

```html
<li class="token"><span class="number">4</span><span class="name">Meena</span></li>
```

- `addToken(number, name)` naya token queue ke **end** me lagata hai.
- `addUrgent(number, name)` **sabse aage** lagata hai. Uske `li` par `token` ke saath class `urgent` bhi.
- `callNext()` pehla token nikaalta hai. Board `#now` kehta hai, jaise `Token 4, please come in`. Khaali queue par `callNext()` se kuch nahi badle, error bhi nahi.

`#empty` (`Nobody is waiting`) `hidden` attribute se chhupa hai. Queue khaali ho to dikhao, koi aaye to chhupao.

`page.js` `Give a token`, `Urgent patient`, `Call next` par tumhare functions bulata hai. `number` text hai, kyunki urgent tokens `U1`, `U2` jaise.

**Example.** Queue 4, 5, 6. `Give a token`: 4, 5, 6, 7. `Urgent patient`: U1, 4, 5, 6, 7. `Call next` U1 nikaalta hai, board `Token U1, please come in`.
