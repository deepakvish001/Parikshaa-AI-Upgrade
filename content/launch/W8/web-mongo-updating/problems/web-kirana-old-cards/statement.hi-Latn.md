**`tidy.js` likho**, taaki `node tidy.js` har purane card (darjan me ginti) ko naye form (ek-ek piece) me laaye. `products` me dono hain:

```
old: { name: "Agarbatti", price: 15, qty: 3, note: "ask Verma ji" }
new: { name: "Match box", price: 2, stock: 40 }
```

Upar wala card aisa ban jaata hai:

```
{ name: "Agarbatti", price: 15, stock: 36, tidiedAt: <now> }
```

- **Purana card** wo hai jisme `qty` field ho, yaani kitne darjan. Ye 0 bhi ho sakta hai, ya 2.5.
- `stock` wahi maatra hai par pieces me: har darjan ke 12. `qty` field hat jaata hai.
- `note` field bhi hat jaata hai, sirf khaali nahi hota. Kuch purane cards me ye tha hi nahi.
- `tidiedAt` me is run ki date aur time hai, date ki tarah, text ki tarah nahi.
- Baaki saare fields jaise the waise hi rehte hain.

**Baaki har card naya card hai, aur usme kuch bhi nahi badalna chahiye**: uska `stock` aur `note` wahi rehta hai, aur use `tidiedAt` nahi milta.

End me program print karta hai ki kitne cards naye roop me aaye, yahan `Tidied 1`. Doosri baar chalane par jo cards ho chuke hain wo waise hi rehte hain, aur koi purana card na bacha ho to `Tidied 0` print hota hai.

Database se ek se zyada baar baat kar sakte ho.
