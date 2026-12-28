Metro ke dibbe me laga sign station ka naam dikhata hai. Guard ke paas ek button hai, `Next station`, par use dabane par abhi kuch nahi hota. **`script.js` likho** taaki har click sign ko ek station aage le jaaye.

File `data.js` me poora safar hai: list `STATIONS`, jisme 6 naam sahi order me hain. Page khulte hi sign par pehla naam `Clock Tower` pehle se hota hai.

**`#next` par har click**

- `#station` `STATIONS` ke agle station ka naam dikhata hai.
- Jab tak aage koi station baaki hai, `#note` `Mind the doors` hi rehta hai.
- Jab sign aakhri station par pahunche, tab usi click ke saath `#note` kehta hai `Last stop, please get down`.

**Aakhri station ke baad** click se kuch nahi badalta: naam aur note jaise hain waise hi rehte hain.

Pehle click se pehle kuch nahi badalna chahiye. Map par chhoti train apne aap chalti hai: `#station` badalne par ye kaam `map.js` karta hai.

Apna function har click par chalana ho to use button ko de do: `next.addEventListener("click", yourFunction)`. `script.js` ke comments teen steps batate hain.

**Example.** Pehla click `Old Market` dikhata hai, doosra `College Gate`. Paanchva click `Airport` aur aakhri stop wala note dikhata hai. Chhathe click se kuch nahi badalta.
