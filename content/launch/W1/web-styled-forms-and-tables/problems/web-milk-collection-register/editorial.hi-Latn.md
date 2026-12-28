## Idea

Yahan akela kuch bhi mushkil nahi hai. Mushkil wahan hai jahan hisse milte hain: ek kone me do sticky dishayein, stripe ke saamne nishaan, sticky cell ke saamne keyboard. Ise parton me banao aur har part ke baad dekho.

## Kadam-kadam

**1. Box** par `max-height: 420px` aur `overflow: auto` hai. Ab wo scroll hota hai, page nahi.

**2. Kya ruka rehta hai.** Heading cells ko `top: 0`, member cells ko `left: 0`, aur kone ko dono milte hain. Sticky cells normal cells ke upar hote hain; aapas me HTML me baad wala jeetta hai. Isliye batao ki kaun kiske upar hai:

```css
thead th { z-index: 2; }
tbody th { z-index: 1; }
thead th:first-child { left: 0; z-index: 3; }
```

**3. Rows.** Rang `tr` par hai. Member cell use le leta hai, us waqt wo jo bhi ho:

```css
tbody th { background: inherit; }
```

**4. Nishaan.** `:focus-within` row se tab match karta hai jab uske andar kisi par focus ho. `tbody tr:focus-within` likho, stripes ke baad. Tab wo `tbody tr:nth-child(even)` jitna hi strong hai, aur baad wala rule jeetta hai.

**5. Keyboard.** Browser focus wali field ko scroll karke saamne laata hai, par use nahi pata ki upar 48px aur left me 128px dhake hue hain. Use batao:

```css
.box { scroll-padding: 48px 0 0 128px; }
```

**6. Fields.** Ek width, ek height, `tabular-nums`, aur galat litre ke liye `:user-invalid`. Wo tab tak rukta hai jab tak field chhodi na jaye ya form bheja na jaye. Total me "Check" shabd yahi baat rang ke bina kehta hai.

## Aam galtiyan

- **`z-index` nahi.** Naam kone ke upar aa jaate hain.
- **Member cell bina background ke.** Litre naamon ke peeche se dikhte hain.
- **`scroll-padding` nahi.** Mouse se sab theek hai. Shift+Tab se focus naamon ke peeche gayab ho jaata hai.
- **`tr:focus-within`.** Stripe wale rule se kamzor hai, isliye har doosri row kabhi peeli nahi hoti.

## Poora solution

[[code-tabs]]
