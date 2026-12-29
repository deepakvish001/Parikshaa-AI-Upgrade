**`keep.js` me `keep(source, name)` likho.** `source` camera ki stream hai, `name` uski tasveer ki file. Radio line aksar beech me tootti hai, aur aadhi tasveer na bachni chahiye, na achhi ko mitani chahiye.

**Jab tak tasveer aa rahi hai**, wo `<name>.part` me likhi jaati hai, jaise `photos/noon.jpg.part`. Pehle se koi file `name` ho to wo jaisi thi waisi rehti hai.

**Jab sab aa jaaye**, file ko uska asli naam milta hai, purani ki jagah. Koi `.part` nahi bachta. Tab `keep` ka promise fulfil hota hai.

**Jab kuch fail ho**, pehle hi pal me ya baad me:

- promise **usi error** ke saath reject hota hai: camera ka apna, ya us file ka jo likhi nahi ja sakti (`ENOENT` agar uska folder hai hi nahi);
- koi `.part` nahi bachta, aur purani achhi `name` ko kuch nahi hota;
- camera ki stream aur file, dono band hain.

**Example.** `day.txt` me noon ki tasveer poori aati hai, aur dusk ki tasveer ke do tukdon ke baad line toot jaati hai. `node main.js day.txt` ye print karta hai

```
photos/noon.jpg
  while it comes: noon.jpg.part
  kept
  photos: noon.jpg "The gate is shut."
photos/dusk.jpg
  while it comes: dusk.jpg.part, noon.jpg
  failed: LINE_BROKE
  photos: noon.jpg "The gate is shut."
```
