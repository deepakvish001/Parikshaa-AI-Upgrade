## Idea

Page ka text apna font parent se leta hai. Form controls nahi lete: browser har tarah ke control ko apna font, apni width aur naapne ka apna tareeka deta hai. Isliye kaam hai **in farkon ko ek hi baar me, saare controls ke liye saath me hatana**.

## Kadam-kadam

**1. Element se chuno, type se nahi.** `input` me text, date, number, phone, time aur baad me jodi hui har type aa jaati hai:

```css
input,
select,
button {
  font: inherit;
}
```

`font: inherit` size, family, weight aur line height parent se leta hai. Ek fayda aur: iPhone ka Safari page ko zoom kar deta hai jab field ke akshar 16 px se chhote hon. 17 px par wo aisa nahi karta.

**2. Height do, aur batao usme kya-kya gina hai.** Browser `select` aur `button` ko border andar gin kar naapte hain, par text field ko uske bina. Tab wahi `height: 48px` do alag nateeje deta hai. Ek line dono ko barabar karti hai:

```css
box-sizing: border-box;
height: 48px;
```

**3. Box ko bharo.** `width: 100%` ka matlab hai `.field` ki width. `border-box` ke saath padding aur border usi me gine jaate hain, isliye kuch bahar nahi nikalta.

**4. Example text ko rang do.**

```css
::placeholder {
  color: #61756a;
  opacity: 1;
}
```

`::placeholder` sirf example text hai. Firefox use apne aap aadha halka kar deta hai, aur `opacity: 1` ise rokta hai. Ye grey safed par aaram se padha jaata hai, phir bhi type kiye text se halka hai, isliye khaali field bhari hui nahi lagti.

## Aam galtiyan

- **Sirf padding, height nahi.** Date field ke andar icon hota hai aur `select` ki apni jagah hoti hai, isliye heights barabar hongi iska bharosa nahi, aur 48 px bhi nahi.
- **`border-box` nahi.** Text fields 66 px oonchi ho jaati hain aur right me bahar nikalti hain.
- **Types ki list.** `input[type="text"]` aur do aur pehle form ke liye theek hain. Doosre form ki phone aur time fields chhoot jaati hain.
- **`input` par grey rang.** Tab type kiya hua text bhi grey hota hai, aur pata nahi chalta ki kaunsi fields bhar chuki hain.

## Poora solution

[[code-tabs]]
