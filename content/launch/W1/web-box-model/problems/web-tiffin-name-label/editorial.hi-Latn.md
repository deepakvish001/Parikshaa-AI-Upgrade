## Idea

Shabdon ke aas-paas do tarah ki khaali jagah hoti hai, aur kaunsi kya hai ye border tay karta hai. Line ke **andar** ki jagah `padding` hai. Line ke **bahar** ki jagah `margin` hai. Bas poochho "andar ya bahar?", aur jawab khud mil jaata hai.

## Kadam-kadam

**1. Shabdon ke liye jagah.** Shabd cream kagaz ke kinare se chipke hain. Unke aas-paas aur kagaz chahiye, isliye jagah andar honi chahiye:

```css
.label {
  padding: 16px;
}
```

Box ka background uski padding par bhi chadhta hai. Isiliye kagaz bhi saath me badhta hai.

**2. Laal line.** `border` ek chhota roop hai: motai, line ka kism aur rang ek saath.

```css
border: 4px solid rgb(178, 38, 30);
```

Ye padding ke theek bahar banta hai.

**3. Label aur dabbe ke beech jagah.** Ab line ke chaaron taraf steel dikhna chahiye. Margin ka apna koi background nahi hota, isliye box ke peeche jo bhi hai wo wahan dikhta hai:

```css
margin: 20px;
```

Rule me teeno lines kis kram me hain, isse farak nahi padta. Browser box hamesha andar se bahar ki taraf banata hai.

## Aam galtiyan

- **Dono ko adal-badal karna.** Andar ki jagah ke liye `margin` likha to shabd ab bhi line se chipke rehte hain. Background ka rang turant bata deta hai ki tumne kaunsa lagaya hai.
- **Line ka kism nahi likha.** `border: 4px red` kuch nahi banata, kyunki jab tak tum line ka style na do, wo `none` hota hai.
- **Shabdon par padding.** `.label p` text ki har line ke aas-paas jagah daal deta hai. Jagah label ki hai, bas ek baar.
- **`border: 4px, solid, red`.** Comma se poori line galat ho jaati hai, aur browser use chhod deta hai. Yahan sirf space lagta hai.

## Poora solution

[[code-tabs]]
