## Idea

Yahan sab kuch ek hi cheez ka hai, rule card ka. Isliye saare styles ek block me reh sakte hain, aur uske andar `&` ka matlab hai "ye card". Phir ek chhoti si space matlab badal deti hai: **space ho to tum card ke andar dekhte ho, space na ho to khud card ko**.

## Kadam-kadam

**1. Andar likha seedha selector matlab "card ke andar".** Block me `h2` `.rules h2` ki tarah chalta hai, isliye page ki koi aur heading nahi chhui jaati.

**2. Class wahi, jagah do.** `star` shabd kuch cards par hai aur kuch lines par bhi:

```css
.rules {
  &.star { background-color: rgb(255, 243, 209); }
  & .star { color: rgb(133, 72, 0); }
}
```

Pehle ko browser `.rules.star` padhta hai: ek hi element jis par dono classes hain. Doosre ko wo `.rules .star` padhta hai: card ke andar kahin bhi star wali cheez. Doosre ka `&` chhod sakte ho; pehle ka `&` nahi chhod sakte.

**3. States bhi andar baithti hain.** `button:focus` block ke andar waise hi chalta hai jaise bahar. Class `read` card par lagti hai, par badalti heading hai, isliye dono baatein judti hain: `&.read h2` yaani "padhe hue card ke andar ki heading".

**4. Padhi hui heading jeetti hai.** Block ke `h2` ka vazan ek class aur ek tag hai. `&.read h2` ka vazan do class aur ek tag hai, isliye wo jeetta hai, kram koi bhi ho.

## Aam galtiyan

- **Card ke liye `& .star`.** Iska matlab card kabhi nahi hota. Star wali lines ko peela background mil jaata hai aur card safed rehta hai.
- **Lines ke liye `&.star`.** Ab poora star wala card bhoora aur bold hai, aur baaki cards ki star wali lines saadi reh jaati hain.
- **Block se bahar nikla rule.** Bahar likha `.star` page ke intro wale "starred rule" tak bhi pahunchta hai, gehre neele par bhoora.
- **Bahut gehri nesting.** Har level style ko HTML se aur kas kar baandh deta hai. Ek ya do level kaafi hain.

## Poora solution

[[code-tabs]]
