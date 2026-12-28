Pahadi bus teen gaon se guzarti hai, aur har gaon ka patthar batata hai ki tum kahan ho. Abhi teeno patthar ek hi baat kehte hain, kyunki ek gaon haath se likha hua hai. **`village-sign.jsx` me component `VillageSign` ko aise badlo ki har patthar apna gaon dikhaye.** Jo file ise use karti hai, `hill-road.jsx`, wo di hui hai. Usme aisi lines hain:

```jsx
<VillageSign name="Kothgaon" height={1240} distance={8} />
```

Yahan `name`, `height` aur `distance` **props** hain. Ye tumhare function tak ek saath, ek object bankar pahunchte hain. `function VillageSign(props)` likho, phir `{props.name}` naam ko page par rakh deta hai.

Chaaron tags unki classes ke saath waise hi rakho, aur unme ye dikhao:

- `name`: gaon ka naam
- `distance`: kilometre, jaise `8 km`
- `height`: metre, jaise `1240 m`
- `feet`: wahi oonchai feet me, jaise `4067 ft`. Ek metre 3.28 feet hai. Jawab ko `Math.round` se sabse paas ke poore number tak round karo.

Button **Other road** teen doosre gaon laata hai. Wo diya hua hai aur chalta hai; kaise, ye padhna zaroori nahi.

**Example.** Doosre patthar ko `name="Baanjdhar"`, `height={1565}` aur `distance={14}` milte hain. Use `Baanjdhar`, `14 km`, `1565 m` aur `5133 ft` dikhana hai.
