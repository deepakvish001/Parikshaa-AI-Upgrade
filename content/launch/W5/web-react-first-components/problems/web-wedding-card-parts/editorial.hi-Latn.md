## Idea

Page chhote components se banta hai, aur har ek apni file me reh sakta hai. `export` component ko bahar deta hai, `import` use andar laata hai. Uske baad wo tag ki tarah use hota hai, aur doosron se bana component bhi ek hi component hai: `main.jsx` sirf `Card` ko jaanta hai.

## Kadam dar kadam

**1. Hissa likho.** Ye ek function hai jo JSX lautata hai, aur aage `export` hai:

```jsx
export default function Blessing() {
  return <p className="blessing">With the blessings of Dadi and Nani</p>;
}
```

Ek file me ek hi `default` ho sakta hai. Jis file me ek mukhya cheez ho, uske liye ye theek hai.

**2. Chaaron import karo.** Har file me `default` shabd dhoondho. Jahan hai, wahan braces nahi; jahan nahi hai, wahan braces:

```jsx
import Couple from "./couple";
import { DateLine, Venue } from "./details";
```

**3. Kram se rakho.** `invite` ke andar har hisse ka ek tag likho. Tags ka kram hi card ka kram hai.

## Aam galtiyan

- **Default export ke gird braces.** `import { Couple } from "./couple"` naam se `Couple` maangta hai, aur `couple.jsx` me sirf default hai. File build ho jaati hai, par browser use load karte hue ruk jaata hai aur page par card aata hi nahi. Page khaali ho to pehle imports ko exports se milao.
- **`DateLine` ke gird braces nahi.** Wahi baat ulti taraf se: `details.jsx` me default hai hi nahi.
- **Hisse galat kram me, ya ek hissa do baar.** Koi warning nahi aati. Card ko dekhne se pata chalta hai.
- **Hall ka naam card me khud likhna.** Wedding ke liye sahi dikhta hai. `Reception` ke baad date badalti hai aur mehmaan galat hall pahunch jaate hain.

## Poora solution

[[code-tabs]]
