## Idea

Chat ke do hisson ki height pakki hai, aur screen har device par alag hai. Isliye list ki height koi ek number me nahi likh sakta. Par sab ye likh sakte hain ki **use nikaalna kaise hai**: screen, do pakke hisse ghata kar.

## Kadam-kadam

**1. Browser ko ghatane do.** `calc()` aisi units mila sakta hai jinhe hum khud nahi jod sakte:

```css
.messages {
  height: calc(100vh - 136px);
  height: calc(100dvh - 136px);
}
```

136 me 64 header ke hain aur 72 writing bar ke. `100vh` screen ki poori height hai.

**2. `dvh` bhi kyun.** Bahut se phones par `100vh` address bar ke **bina** wali height hai. Jab tak bar dikh raha hai, page zyada ooncha hai aur writing bar kinare ke neeche khisak jaata hai. `100dvh` wahi hai jo abhi sach me dikh raha hai, aur bar ke jaane par badal jaata hai. Purana browser `dvh` nahi jaanta, us line ko chhod deta hai aur `vh` wali line rakhta hai. Isiliye nayi line doosre number par aati hai.

**3. List ko scroll hone do.** Sirf pakki height kaafi nahi: messages box se bahar nikal kar writing bar ke upar aa jaate.

```css
.messages { overflow-y: auto; }
```

**4. Width ke liye bhi wahi hisaab.** Width me `100%` parent ke andar ki jagah hai, yahan list ki row:

```css
.bubble { max-width: calc(100% - 48px); }
```

Ye limit hai, width nahi, isliye "Okay." chhota hi rehta hai.

## Aam galtiyan

- **Minus ke aas-paas space nahi.** `calc(100dvh-136px)` valid nahi hai. Browser chupchaap poori line chhod deta hai, aur list pehle jitni lambi rehti hai.
- **List ke liye `min-height`.** Ye zyada hone deta hai, isliye list messages ke saath badhti hai aur andar kuch scroll nahi hota.
- **Sirf ek pakka hissa ghatana.** Tab page 72 px zyada ooncha hota hai, aur do scroll bars dikhte hain.
- **Width sirf per cent me.** `86%` ek phone par lagbhag 48 px chhodta hai. Laptop par row chaudi hai, to khaali jagah bhi badh jaati hai.
- **`height: 100%`.** Ye parent ki height maangta hai, aur parent apne children se poochta hai. Shuru karne ko koi number hi nahi, isliye asar nahi hota.

## Poora solution

[[code-tabs]]
