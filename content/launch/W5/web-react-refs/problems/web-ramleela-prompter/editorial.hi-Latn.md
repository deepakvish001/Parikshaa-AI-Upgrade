## Idea

Zyada tar parent child ko props se kuch batata hai. "Ek line aage jao" alag hai: ye koi sach nahi, ek hukm hai, ek baar diya hua. Hukm ke liye parent `ref` rakh sakta hai, aur us `ref` me kya hoga ye `useImperativeHandle` tay karta hai: yahan chaar functions, element nahi. Desk line maang sakta hai. Galti se box khaali nahi kar sakta, na uska style badal sakta hai.

## Kadam dar kadam

**1. Abhi wali line box ki state hai.** Doosra scene naye sire se shuru hona chahiye, isliye bahar wala component andar wale ko `key={props.scene.id}` deta hai.

**2. Sabse nayi value se gino.**

```jsx
const next = () => setNow((at) => Math.min(at + 1, lines.length - 1));
```

Skip two React ke phir draw karne se pehle `next` ko do baar bulata hai. Dono calls me `now` wahi number hai; `at` nahi.

**3. Functions haath me do.**

```jsx
useImperativeHandle(ref, () => ({ next, back, toStart, toRole }));
```

**4. Role ki agli line.** Pehle ek kadam badho, phir dekho. `% lines.length` end se shuru par le jaata hai. `some` pehle hi bata chuka hai ki aisi line hai, isliye loop khatam hota hai.

**5. Box ko scroll karo, page ko nahi.** `items` refs ki list hai, har line ka ek element. Box tabhi hilta hai jab line ka upar wala kinara dikhte hisse se upar ho, ya neeche wala usse neeche. `scrollIntoView` chhota hota, par wo box ke aas paas sab kuch bhi scroll karta hai.

**6. Keys.** Browser arrows se box ko khud scroll karta hai. `preventDefault` use rokta hai, isliye key sirf line badalti hai.

`onLine` effect me hai, kyunki number tabhi pata chalta hai jab ek press ke saare calls gine ja chuke hon.

## Aam galtiyan

- **Element hi de dena.** Phir har parent kuch bhi kar sakta hai, aur tum box ke andar kuch badal nahi paoge.
- **`setNow(now + 1)`.** Skip two ek hi line aage jaata hai.
- **Abhi wali line se dhoondhna.** Go to role wahi line paata hai jis par khada hai, aur wahan se nikalta nahi.
- **`scrollIntoView`.** Chhoti screen par page kood jaata hai, aur desk gayab.

## Aage socho

Line 1 par box ko haath se scroll karo aur **To the start** dabao: number nahi badalta, isliye kuch draw nahi hota aur box wahin rehta hai. Line ko wapas kaise laoge?

## Poora solution

[[code-tabs]]
