## Idea

Teen cards ko wahi kuch lines chahiye: ek state jo on ya off hai, aur do functions jo use badalte hain. Component apni state ki lines doosre ko udhaar nahi de sakta, par ek function unhe rakh sakta hai. Jo function hooks bulata hai wo khud hook hai. Uska naam `use` se shuru hota hai, taaki sabko, linter ko bhi, pata ho ki us par hooks ke rules lagte hain.

## Kadam dar kadam

**1. State ko bahar nikaalo.** `useState` wali line pump se hook me jaati hai. Pump me jo `false` likha tha wo ab parameter hai:

```jsx
export function useSwitch(startsOn = false) {
  const [on, setOn] = useState(startsOn);
```

**2. Card ko jo chahiye wahi wapas do.** Khud `setOn` nahi, balki saaf naam wale do functions. Bulane wala switch ko koi ajeeb value nahi de sakta.

**3. Agli state pichhli state se nikaalo.**

```jsx
const flip = () => setOn((was) => !was);
```

React andar wale function ko sabse nayi value ke saath bulata hai. Usi click ka doosra flip dekhta hai ki pehle ne kya kiya.

**4. Koi parameter mat lo.** Page `onClick={flip}` likhta hai, isliye button `flip` ko click event ke saath bulata hai. Hamare function me parameter hai hi nahi, aur event chhoot jaata hai.

**5. Use lagao.** Pump me ab state ki jagah ek line hai. `useSwitch` ki har call apni alag state banati hai: hook code baantta hai, value nahi.

## Aam galtiyan

- **`flip(value)`, jahan value chhodi ja sakti hai.** Click ek event deta hai, aur wo bhi ek value hai. Switch `On` ho jaata hai aur wahin atak jaata hai.
- **`setOn(!on)`.** Test ke dono flip wahi purana `on` padhte hain. Test ke baad fan `On` hai.
- **`turnOff` jo sirf flip karta hai.** Pump chal raha ho tab tak sahi hai. **The tank is full** ek baar aur dabao, aur pump chal padta hai.
- **Pump apni state khud rakhta hai.** Page sahi dikhta hai, par wahi lines ab do jagah hain, aur agli repair sirf ek tak pahunchti hai.

## Poora solution

[[code-tabs]]
