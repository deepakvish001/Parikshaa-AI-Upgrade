## Idea

Do elements milkar kaam karte hain. Badge normal flow se bahar nikalta hai, aur box kehta hai: "mujhse naapo". Phir do numbers badge ko kone par rakh dete hain.

## Kadam-kadam

**1. Badge ko flow se uthao.**

```css
.count { position: absolute; }
```

Absolute element ab koi jagah nahi leta. Isiliye badge wala box utna hi ooncha ho jaata hai jitna bina badge wala.

**2. Use naapne ke liye kuch do.** Absolute element apne ancestors me upar dekhta hai, aur sabse paas wale us element ko leta hai jiski position ho. Koi na mile to wo page se naapta hai, aur saare badges page ke kone me ek doosre par pade rehte hain. Isliye:

```css
.tiffin { position: relative; }
```

Isse kuch hilta nahi. Ye bas box ko andar ke badge ka frame bana deta hai.

**3. Jagah do.** `top: 0; right: 0` badge ko theek kone ke andar rakhta. Minus value use kinare ke bahar dhakelti hai:

```css
.count {
  top: -10px;
  right: -10px;
}
```

**4. `right` kyun, `left` kyun nahi?** Jis side ka naam likhte ho, wahi side tiki rehti hai. `right` ke saath right kinara pakda hua hai aur lamba number left me badhta hai. `left` ke saath `108` box se door badhta, aur phone par screen ke bahar.

## Aam galtiyan

- **Badge par `position: relative`.** Wo text ke neeche apni purani jagah se 10px hilta hai, aur wahan ki jagah ghiri rehti hai.
- **Pakki `width: 28px`.** `3` ke liye sundar gol banta hai, par `108` bahar nikal jaata hai. `min-width` dono sambhalta hai.

## Poora solution

[[code-tabs]]
