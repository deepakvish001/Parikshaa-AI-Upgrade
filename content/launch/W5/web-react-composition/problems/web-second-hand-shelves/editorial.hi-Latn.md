## Idea

Dono shelf ek hi tarah dhoondhti aur chunti hain, par kitaab cycle jaisi bilkul nahi dikhti. Isliye kaam `Shelf` me rehta hai, aur look page se ek function ban kar aata hai. `children` kisi bhi value ki tarah function bhi ho sakta hai. Use React call nahi karta, tum karte ho.

## Kadam dar kadam

**1. Search ka result har draw par nikalta hai.**

```jsx
const wanted = search.trim().toLowerCase();
const found = items.filter((item) => textOf(item).toLowerCase().includes(wanted));
```

`Shelf` kabhi `title` ya `model` nahi maangta. Wo `textOf` se puchta hai, isliye wo aisi cheezein bhi rakh sakta hai jinke baare me use kuch pata nahi.

**2. Har cheez ke liye function call karo.**

```jsx
<li key={item.id}>
  {children(item, { chosen, choose: () => setChosenId(chosen ? null : item.id) })}
</li>
```

Page ko draw karne ke liye jo chahiye wo mil jaata hai: ye chuni hui hai ya nahi, aur ise kaise chunna hai. `choose` ko apna item pehle se pata hai. Isliye `onClick={choose}` bhi chalta hai, jabki React use tab click ka event deta hai.

**3. Key `li` par lagti hai.** Har round ka sabse bahar wala element wahi hai, aur wo tumhara hai. Drawing ke andar seller button ki apni state hai. Key `item.id` ho to upar ki kitaabein hatne par bhi React us state ko usi kitaab ke saath rakhta hai.

**4. `id` yaad rakho, jagah nahi.** Teesri cycle search ke baad doosri ho jaati hai. Uski `id` `c3` hi rehti hai.

## Aam galtiyan

- **`key={i}`.** Malgudi Days ka seller kholo aur `narayan` dhoondho: ab The Guide ka seller khula dikhta hai.
- **`choose: setChosenId`.** Tab page ko pata hona chahiye ki `id` deni hai. Wo bina kuch diye call karta hai, aur kuch chuna nahi jaata.
- **Sabke liye ek search.** Component ke bahar bani state dono shelf ke liye ek hi hoti hai. `useState` andar ho to har shelf ki apni hoti hai.

## Poora solution

[[code-tabs]]
