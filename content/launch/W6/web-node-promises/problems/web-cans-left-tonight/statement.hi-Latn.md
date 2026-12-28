Har shaam Bhola Sarayu hostel ke blocks me paani ke bhare hue cans ginte hain. Program har block ka number poochta hai, par print kuch aur hi karta hai. **`evening.js` poora karo.**

```
node evening.js A C D
```

ko har block ki ek line print karni hai, phir total:

```
A: 14
C: 9
D: 6
Total: 29
```

**Numbers kahan se aate hain**

`store.js` ka `cansLeft("A")` ek `async` function hai: uska jawab baad me aata hai, jab Bhola gin chuke hote hain. Turant wo jo deta hai wo ek **promise** hai, aisi cheez jisme jawab baad me aayega. Call se pehle `await` lagao, to program wahin rukta hai jab tak jawab na aa jaye, aur tumhe seedha number milta hai:

```js
const cans = await cansLeft("A");
```

Module me `await` har function ke bahar bhi likh sakte ho, aur `for` loop ke andar bhi.

**Rules**

- Lines usi order me aayein jisme blocks type hue.
- Total sabse aakhir me, ek hi baar, har block ka jawab aane ke baad. Kis block ko kitna time lagega, ye har shaam alag hai: ek turant jawab de sakta hai, doosre ko das guna time lag sakta hai.
- Jis block me ek bhi can nahi bacha, uski line bhi print hoti hai: `B: 0`.
- Koi block type nahi hua to sirf `Total: 0` print hota hai.

Numbers `stock.js` me hain, aur roz badalte hain.
