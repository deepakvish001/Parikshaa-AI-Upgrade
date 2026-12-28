Padosiyon ne teen shaam carrom khela, aur board par sabse achhe teen players ke naam aane chahiye. Abhi us par `Nobody yet` likha hai. **`best-three.jsx` me component `BestThree` ko poora karo.** Baaki files di hui hain.

Prop poori list ya object bhi ho sakta hai. Parent tumhe dono me se ek-ek deta hai, braces me:

```jsx
<BestThree players={evening.players} match={evening.match} />
```

- `players` ek list hai jisme har player ka ek object hai, jaise `{ name: "Lata", points: 17 }`, usi order me jisme unhone khela.
- `match` ek object hai, jaise `{ place: "Raju tea stall", boards: 8 }`. JSX me `{match.place}` uski jagah dikhata hai.

Classes waise hi rakho, aur unme ye dikhao:

- `place`: match ki jagah
- `best`: sabse zyada points wale teen players, sabse achha pehle, ek hi text me: naam, space, points, aur do players ke beech comma aur space. Teen se kam ne khela ho to sirf unhi ke naam do. Kinhi do players ke points barabar nahi hain.
- `boards`: boards ki ginti, jaise `8 boards`

List parent ki hai. **Order of play** tumhare board ke baad wahi list dikhata hai, aur use hamesha usi order me rehna hai jisme unhone khela.

**Example.** Friday ko `best` me `Rukhsar 31, Dennis 24, Lata 17` hai, aur Order of play ab bhi `Dennis`, `Lata`, `Rukhsar` se shuru hota hai.
