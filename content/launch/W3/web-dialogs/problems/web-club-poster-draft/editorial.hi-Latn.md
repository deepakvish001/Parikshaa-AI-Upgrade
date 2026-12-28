## Idea

Page ko ek hi baat pata honi chahiye: **kya form me aisa text hai jo kho jaayega?** Ise yaad rakhna zaroori nahi, fields ko poster se mila kar kabhi bhi poochha ja sakta hai. Mushkil hissa Escape hai. Us key ke liye browser ke apne iraade hain, isliye use poora apne haath me lena padta hai.

## Kadam-kadam

**1. Khulte waqt bharo, jaate waqt milao.**

```js
function isChanged() {
  return titleField.value !== posterTitle.textContent || lineField.value !== posterLine.textContent;
}
```

Text wapas type karne par ye khud phir `false` ho jaata hai. Aur fields har baar khulte waqt bharti hain, isliye phenka hua draft laut nahi sakta.

**2. `Close` aur Escape ka ek hi raasta.**

```js
function leave() {
  if (isChanged()) ask.showModal();
  else editor.close();
}
```

Sawaal se pehle form band **nahi** hota. Doosra dialog bas uske upar aa jaata hai. Uske band hone par browser focus ko form me wahin rakhta hai jahan wo tha.

**3. Escape apne haath me lo.** Aam salaah hai `cancel` event me `preventDefault()`. Ise asli keys se chala kar dekho: type karo, phir lagataar 8 baar Escape dabao. Sawaal khulta hai, band hota hai, khulta hai, aur kuch baar ke baad form khud band ho jaata hai aur text gaya. Chrome page ko ginti ki baar hi mana karne deta hai. Uske baad use pehle koi click ya doosri key chahiye, taaki koi page logon ko band na kar sake. Jawab ye hai ki key ko hi roko, dono dialogs ke liye:

```js
document.addEventListener("keydown", (event) => {
  if (event.key !== "Escape" || !editor.open) return;
  event.preventDefault();
  if (ask.open) ask.close();
  else leave();
});
```

Dono kyun? Sawaal ko browser par chhod do to baad ka koi Escape dono dialogs ek saath band kar sakta hai.

`cancel` ka listener doosre pehre ki tarah rehta hai, phone ke back gesture ke liye, jo bina key ke aata hai.

**4. Save.** Form par `method="dialog"` hai, isliye wo apna dialog khud band karta hai. `submit` ka listener sirf poster likhta hai.

## Aam galtiyan

- **Ek flag jise `input` true kar deta hai.** Text phir purana ho jaaye tab bhi wo poochhta hai. Log aise sawaal bina padhe hatana seekh jaate hain.
- **Pehle form band karna, phir poochhna.** `Keep writing` ko use phir kholna padta hai, aur focus pehli field par kood jaata hai.
- **Escape ko ek hi baar test karna.** Aise bugs baad ki baar dabane me rehte hain.

## Poora solution

[[code-tabs]]
