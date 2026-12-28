## Idea

Key ka press us element par jaata hai jiske paas focus hai, aur phir upar window tak. Page ko use har jagah se sunna ho, focus chahe jahan ho, to kisi ko window par sunna padega. Window React ke bahar hai, isliye ye effect ka kaam hai. Aur jo wahan listener lagata hai, use hataana bhi usi ko hai.

## Kadam dar kadam

**1. Tabhi suno jab zaroorat ho.** Koi question khula na ho to effect turant ruk jaata hai:

```jsx
useEffect(() => {
  if (!isOpen) return;
  function onKey(event) { … }
  window.addEventListener("keydown", onKey);
  return () => window.removeEventListener("keydown", onKey);
}, [isOpen, question]);
```

**2. Safai karo.** Effect jo function return karta hai wo uska kaam wapas leta hai. React use effect ke dobara chalne se pehle bulata hai, aur tab jab component chala jaata hai. Use bilkul wahi function chahiye, `onKey`, warna kuch nahi hatta.

**3. Jo bhi padhta hai uska naam likho.** `onKey` us draw ka `question` yaad rakhta hai jisme wo bana tha. List me `question` ho to purana listener jaata hai aur naya aata hai jo abhi ka number jaanta hai.

**4. Buzz.** `event.key` `"a"` hai ya `"A"`, isliye pehle use bada letter banao. Phir awaaz, line, aur question band. Band karne se listener ki safai ho jaati hai, isliye doosri ungli der se pahunchti hai. `setBuzzes((old) => …)` ke function ko sabse nayi list milti hai, isliye `buzzes` effect ki list me nahi chahiye.

## Aam galtiyan

- **Safai nahi.** Pehle buzz ke baad listener ab bhi wahin hai aur ab bhi maanta hai ki question khula hai. Agli key doosri line likhti hai, aur quiz cupboard me ho tab bhi buzzer bajta hai.
- **List me sirf `[isOpen]`.** Host question 1 se question 2 par jaata hai, aur `isOpen` true hi rehta hai. Purana listener bhi rehta hai aur `Question 1` likhta hai.
- **Quiz par hi `onKeyDown`.** Button par click ke turant baad chalta hai, kyunki focus andar hai. Bagal me ek click, aur keys band.
- **Sirf chhote letters se compare karna.** Caps Lock on hai, aur koi buzz nahi kar paata.

## Poora solution

[[code-tabs]]
