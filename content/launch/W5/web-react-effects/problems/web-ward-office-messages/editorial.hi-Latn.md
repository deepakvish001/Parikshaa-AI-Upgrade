## Idea

React wahi draw karta hai jo uske root ke andar hai. Browser ka tab wahan nahi hai: wo browser ka hai, aur hamara code na badle to koi use nahi badalta. React ke bahar ki aisi cheezon ke liye effect hota hai. Ye code ka tukda hai jo React ke draw karne ke baad chalta hai, aur bahar ki cheez ko us haalat se milata hai jo page ab dikha raha hai.

## Kadam dar kadam

**1. Number nikaalo.** Starter ye pehle se karta hai. `unread` messages se aur padhe hue se nikalta hai, isliye use apni state nahi chahiye.

**2. Title effect me likho.**

```jsx
useEffect(() => {
  document.title = unread === 0 ? "Ward office" : `(${unread}) Ward office`;
}, [unread]);
```

**3. Batao ki wo kis par nirbhar hai.** Aakhir ki list me har wo value hoti hai jo effect padhta hai aur jo badal sakti hai. Pehli baar draw hone ke baad effect hamesha chalta hai. Baad me tabhi chalta hai jab list ki koi cheez pichhli baar se alag ho. Yahan wo ek hi value hai, `unread`.

Effect ye nahi poochhta ki number kyun badla. Click ho, button ho ya parent se aaya message: sabke ant me ek naya `unread` hai. Isiliye yahan har handler me ek line se ek effect behtar hai.

## Aam galtiyan

- **Khaali list `[]`.** Effect ek baar chalta hai. Tab hamesha `(3) Ward office` kehta rehta hai.
- **List me `[readIds]`.** Message kholna chal jaata hai, par naya message `messages` ko badalta hai, `readIds` ko nahi. Tab purane number par ruka rehta hai.
- **Click handler me title set karna.** Phir count badalne ke har raaste ko wahi line chahiye, aur Mark all as read ya naya message jaldi hi chhoot jaata hai.
- **Brackets hamesha likhna.** `(0) Ward office` clerk ko bewajah bulata hai.

React 19 me ek doosra tareeka bhi hai: component me kahin bhi `<title>` draw karo, React use khud head me rakh deta hai. Yahan wo bhi sahi hai. React ke bahar ki zyadatar cheezon ke liye aisa koi tag nahi hota, aur wahan effect hi raasta hai.

## Poora solution

[[code-tabs]]
