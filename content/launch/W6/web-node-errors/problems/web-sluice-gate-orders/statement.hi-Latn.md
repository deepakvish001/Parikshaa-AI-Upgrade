Har subah dam ke gatehouse me orders ki list aati hai: ye gate itne centimetre kholo. Kuch ko mana karna aam baat hai. Program ya uske data ki galti aam baat nahi hai, aur use koi inkaar na samajh le.

`gatehouse.js` diya hua hai: wo gate dhoondhta hai, batata hai ki wo kitna khulta hai, aur use ghumata hai. **Do files likho.**

**`gate-error.js`** class `GateError` export karta hai, jo `new GateError(code, message)` se banti hai. Wo ek `Error` hai, aur uska `name` `GateError` hai.

**`orders.js`** ye export karta hai

- `giveOrder(name, cm)`: gate ghumata hai aur `turnGate` se mili line return karta hai, ya `GateError` throw karta hai aur kuch nahi ghumata. Isi order me jaancho:

| Order | `code` | `message` |
|---|---|---|
| anjaan gate | `NO_GATE` | `no gate called river` |
| gate locked hai | `LOCKED` | `the south gate is locked` |
| gate jitna khulta hai usse zyada | `TOO_WIDE` | `the canal gate opens 60 cm at most` |

- `runOrders(orders)`: `{ name, cm }` ki list leta hai, har mili hui line print karta hai, aur return karta hai ki kitne orders poore hue. Mana kiye order ke liye standard error par `refused LOCKED: the south gate is locked` print karta hai aur aage badhta hai. **Koi bhi doosra error**, `code` ke saath ya bina, program ko jaisa hai waisa hi khatam karta hai: koi `refused` line nahi, koi agla order nahi, exit code 1.

`node main.js morning.txt` standard output par ye print karta hai:

```
north gate: 40 cm
canal gate: 60 cm
carried out: 2 of 5
```
