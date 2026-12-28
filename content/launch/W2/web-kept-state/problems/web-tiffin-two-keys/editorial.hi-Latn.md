## Idea

Storage ek baar me ek hi key likhta hai. "Dono likho ya koi nahi" jaisa kuch nahi hota. Isliye page ko do vaade khud nibhane hain: **jo jodi match nahi karti wo kabhi use nahi hoti**, aur **jo save beech me ruka use wapas palat diya jaata hai**. Dono keys ka `version` number wo dhaaga hai jo unhe baandhta hai.

## Kadam-kadam

**1. Bharose ka faisla ek jagah.** Ek chhota function do raw texts leta hai aur order deta hai, ya `null`:

```js
if (!Number.isInteger(first.version) || first.version !== second.version) return null;
```

Ye sab `try` ke andar hai. Toote text par `JSON.parse` throw karta hai, aur text `null` par `first.version` throw karta hai. Dono ka matlab ek hi hai: bharosa nahi.

Test ka pehla hissa kyun? Versions se pehle wale phone me dono `undefined` hain, aur `undefined !== undefined` `false` hota hai. Uske bina, bina number ke do texts bhi match maane jaate.

**2. Khulne ke teen tareeke.** Bharose wali jodi dikhti hai. Warna roz ka order dikhta hai, aur `#status` wajah batata hai: dono keys na hon to naya ghar, baaki sab damage.

**3. Likhne se pehle dekho.** Pehle `setItem` se pehle dono raw texts rakh lo:

```js
const oldMenu = localStorage.getItem(MENU);
const oldPeople = localStorage.getItem(PEOPLE);
```

**4. Dono likho, aur `catch` me palto.** Doosra write throw kare to pehla apni key badal chuka hota hai. Isliye dono keys ko purana text wapas milta hai. Jo key thi hi nahi, uske liye `getItem` ne `null` diya tha, aur palatne ka matlab `removeItem` hai. `null` likhoge to "null" shabd save ho jaayega.

**5. Number sabse aakhir me badhao.** Page naya version dono writes ke baad hi apnata hai. Mana hue save ke baad purana number ab bhi sahi hai, aur agla save wahi number leta hai.

**6. Focus.** 1 aadmi par `#less` disabled hai, aur disabled button koi key nahi leta. Isliye wahan pahunchane wala press focus `#more` ko de deta hai, aur 6 par ulta.

## Aam galtiyan

- **Sirf "Not saved" kehna.** Message sahi hai, par menu naya ho chuka hai aur log purane hain. Agli baar page khulne par achha order kho jaata hai.
- **Jo aadha padha ja sake use le lena.** Ek save ka Sambar rice aur doosre save ke 5 log aisa order hai jo kisi ne diya hi nahi.
- **Likhne se pehle ginti badhana.** Mana hue save ke baad numbers me gap aa jaata hai.
- **`catch` me screen reset karna.** Tab insaan ko sab kuch phir se chunna padta hai.

## Poora solution

[[code-tabs]]

Agar roop chunna tumhare haath me ho, to ek key me ek JSON text ko in sabki zaroorat nahi. Do keys tab aati hain jab app ke do hisson ki apni-apni key ho.
