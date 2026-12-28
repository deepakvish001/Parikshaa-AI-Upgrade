Sarayu hostel ka subah ka paani chaar geysers garam karte hain, aur ek garam geyser kaafi hai. Program unhe ek ke baad ek aazmaata hai. **`water.js` me `firstReady(names, ms)` likho:** saare geysers ek saath shuru karo, jo pehla ready ho use lo, aur baaki rok do.

`heat(name, { signal })` ek geyser shuru karta hai. Paani garam hone par uska promise naam deta hai, aur geyser kharab ho ya roka gaya ho to reject hota hai. Use tum `AbortController` se rokte ho:

```js
const controller = new AbortController();
const { signal } = controller;

heat("A", { signal });
heat("B", { signal });

controller.abort(); // both go off, and signal.aborted is now true
```

Number `ms` hai, yaani zyada se zyada kitna rukna hai:

```
node morning.js 300
```

```
Hot water from B
A: off
B: ready
C: broken
D: off
```

```
node morning.js 120
```

```
No hot water: Nothing ready in 120 ms
A: off
B: off
C: broken
D: off
```

Aakhri chaar lines `geyser.js` likhta hai, jab program khatam hota hai.

**Rules**

- `firstReady` us pehle geyser ka naam deta hai jo **ready** ho. Kharab wala nahi gina jaata, chahe wo sabse pehle kharab ho.
- Uske baad jo bhi geyser abhi on hai wo off ho jaata hai.
- `ms` ke andar koi ready na ho to jo abhi on hain wo sab off ho jaate hain, aur `firstReady` ek error throw karta hai jiska `message` `Nothing ready in 120 ms` hai (asli number ke saath).
- Usse pehle hi har geyser kharab ho jaaye to `message` `All are broken` hai.
