## Sawaal shuru karo, uska wait mat karo

Page me `await walkersOf(slug)` poore page ko rok deta hai. `await` ke bina bhi call sawaal bhej deti hai, aur hamare haath me ek promise hota hai:

```tsx
const fellows = fellowsOf(slug);
```

Ab page end tak draw ho sakta hai. Jawab sirf ek jagah chahiye, aur wo jagah `Suspense` ke andar hai. Isliye server heading, facts aur fallback turant bhejta hai, connection khula rakhta hai, aur office ko sheet milte hi list bhej deta hai.

## Promise ek prop ki tarah

Checkbox ko state chahiye, isliye list ek client component hai. React use promise hi de sakta hai. `use(fellows)` kehta hai: "mujhe ye value abhi chahiye". Wo na ho to React fallback dikhata hai aur baad me lautta hai. Browser me promise usi jawab se poora hota hai jo page laata hai; koi doosri request nahi jaati.

Promise server par banna chahiye, ya kam se kam us component ke bahar jo use karta hai. Client component ke draw hote waqt bana promise har baar naya hota hai, aur us wait ka ant achha nahi hota.

## Line ke paar kya jaata hai

Promise me jo kuch hai wo page me likha jaata hai, baaki props ki tarah hi. `Promise<Fellow[]>` type phone number hatata nahi; bas uska zikr nahi karta. Isliye `fellowsOf` promise ke nikalne se pehle, server par hi, teen fields wale naye objects banata hai.

Failure bhi wahin sambhala jaata hai. Agar promise khud fail hota, to `use` browser me throw karta, aur bina error boundary ke visitor ka poora page chala jaata. `null` ban kar wo draw karne ka bas ek aur case hai.

## Ek aur tareeka

`Suspense` ke andar ek `async` server component list ka await kar sakta hai aur client hisse ko taiyaar, chhoti ki hui array de sakta hai. Visitor ko wahi dikhta hai. Promise ko prop banana tab kaam aata hai jab client component kaafi upar ho, ya jab kai hisson ko wahi jawab chahiye.

## Aam galtiyan

- **Aisi value ke aas-paas `Suspense` jo pehle se hai.** Page pehle await kar le to fallback kabhi dikhta hi nahi.
- **Poore page ke aas-paas `Suspense`.** Tab sabse pehle sirf "Asking" shabd aata hai.
- **Page me `use` bulana.** Page server component hai; wahan bas await karo, apne ek alag hisse me.

[[code-tabs]]
