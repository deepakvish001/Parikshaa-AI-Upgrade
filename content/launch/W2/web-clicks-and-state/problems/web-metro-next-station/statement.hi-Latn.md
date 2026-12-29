**`script.js` likho** taaki `Next station` par har click sign ko ek station aage le jaaye.

`data.js` me list `STATIONS`, 6 naam order me. Shuru me sign pehla naam `Clock Tower` dikhata hai.

**`#next` par har click**

- `#station` `STATIONS` ka agla naam dikhaye.
- Jab tak station baaki ho, `#note` `Mind the doors` rahe.
- Aakhri station par usi click se `#note` `Last stop, please get down`.

**Aakhri station ke baad** click se kuch nahi badalta.

Pehle click se pehle kuch na badle. Map ki chhoti train `#station` badalne par khud chalti hai (`map.js`).

Har click par function chalane ko: `next.addEventListener("click", yourFunction)`. `script.js` ke comments steps batate hain.

**Example.** Pehla click `Old Market`, doosra `College Gate`. Paanchva `Airport` aur aakhri stop wala note. Chhatha kuch nahi badalta.
