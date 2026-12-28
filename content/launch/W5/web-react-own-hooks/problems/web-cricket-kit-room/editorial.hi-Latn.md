## Idea

React tumhare hooks ki states ek list me rakhta hai aur calls ke order se deta hai: pehli call, pehli state. Ye tab tak chalta hai jab tak component har baar wahi calls usi order me kare. Poora rule yahi hai: hooks ko component ya doosre hook ke sabse upar wale level par bulao, kabhi loop me, condition me ya jaldi wale `return` ke baad nahi.

`useCount` andar `useState` bulata hai, isliye us par bhi wahi rule hai. Isi liye uska naam `use` se shuru hota hai: jo `useCount` ko `map` ke andar padhe, use galti dikh jaati hai.

## Kadam dar kadam

**1. Dhoondho ki calls ki ginti kis se badalti hai.** Naya box loop ko ek chakkar lamba karta hai, isliye React ko aisi call milti hai jiski state uske paas nahi, aur wo error ke saath ruk jaata hai. Band room `useCount(30)` se pehle hi return karta hai, isliye calls kam pad jaati hain. Sort karne se ginti wahi rehti hai, par teesri state ab kisi aur item ko milti hai.

**2. Players ki ginti ko upar le jao**, `if (!open)` ke upar. Ab wo har baar bulayi jaati hai, isliye room band ho tab bhi number rehta hai.

**3. Har row ko apna component do.**

```jsx
function KitRow({ item }) {
  const { count, more, less } = useCount(item.pieces);
```

Component list me jitni baar chaho aa sakta hai. Har ek theek ek call karta hai, aur React uski state usi row ke saath rakhta hai.

**4. Row ko item ki key do**, `key={item.id}`. Ab sort ke baad React row ko phir pehchaan leta hai. Room band hota hai to rows page se jaati hain aur unki state bhi. Isliye agli baar har item 0 se shuru hota hai.

## Aam galtiyan

- **Do me se ek hi theek kiya.** Sirf rows theek hon to **Close the room** ab bhi khaali page chhodta hai. Sirf players theek hon to naya box.
- **`key={i}`.** Ab error nahi aata, par pehli row pehli hi rehti hai, aur gloves ko bats ka number mil jaata hai.
- **Jitne items kabhi bhi aa sakte hain, sabke liye hook bulana.** Order fixed hai, isliye aaj kuch nahi tootta. Par ginti ab room ke paas hai, isliye band karke kholne par purane numbers wapas aate hain. Aur list jis din server se aayegi, ye phir tootega.

## Poora solution

[[code-tabs]]
