## Idea

Page par sab kuch teen baatein tay karti hain: har din ka **poora order**, chuna hua insaan, aur ab tak ke moves. Inhe alag rakho. Filter order ko kabhi nahi chhoota, wo sirf tay karta hai ki kya draw ho. Tab move, ginti aur undo, har ek kuch hi lines ka reh jaata hai.

## Kadam-kadam

**1. Hamesha poora order.** `order` me har din ka ek array hai, chhupe cards ke saath. Filter draw karte waqt aata hai:

```js
const shown = order[at].filter(seen);
box.querySelector(".cards").replaceChildren(...shown.map(makeCard));
box.querySelector(".count").textContent = `${shown.length} of ${order[at].length}`;
```

**2. Dikhta padosi poore order me dhoondho.** `Down` ke liye hum card ke neeche dekhte hain, aur jo nahi dikhta use chhod dete hain:

```js
order[day].findIndex((other, i) => i > at && seen(other))
```

Jawab asli list ka index hai, screen ki jagah nahi. `Up` ke liye `findLastIndex` yahi kaam upar ki taraf karta hai.

**3. Pehle nikaalo, phir daalo.** Card nikalne ke baad wahi index dono haalat me sahi hai. Upar jaate waqt padosi hila nahi, isliye card uske pehle aata hai. Neeche jaate waqt padosi ek jagah upar khisak gaya, isliye card uske baad aata hai.

```js
past.push({ order, card, move });
order = order.map((cards) => cards.filter((other) => other !== card));
order[day].splice(index, 0, card);
```

**4. History lagbhag muft me.** Doosri line dekho: `map` aur `filter` **naye** arrays banate hain. Purana `order` phir kabhi nahi badalta, isliye `past` use seedha rakh sakta hai. Undo ke liye aakhri wala wapas lo:

```js
order = last.order;
draw();
buttonOf(last.card, last.move)?.focus();
```

Na koi jagah nikaalni hai, na koi rule poochhna hai. Wo order pehle board par tha, isliye sahi hai. Filter history me nahi hai, isliye beech me jitni baar chahe badal sakta hai.

**5. Mana ek hi jagah karo.** `target` ya to jagah lautata hai ya wajah. Wajah mile to `press` `past` me likhne se **pehle** ruk jaata hai, isliye mana hua move kabhi khaali undo nahi banta. Page dobara draw bhi nahi hota, aur focus wahin rehta hai.

**6. Focus.** Draw ke baad button phir se dhoondhne ke liye card aur move ka naam kaafi hai. Filter card ko chhupa de to `buttonOf` `null` deta hai, `?.` kuch nahi karta, aur focus `Undo` par rehta hai.

## Aam galtiyan

- **Screen ki jagah use karna.** Do dikhte cards me doosra, paanch me chautha ho sakta hai. Ye tab tak chalta hai jab tak koi filter na lagaye.
- **Ulte move se undo.** `Up` ke baad `Down` un cards ko paar karta hai jo *abhi* dikhte hain, aur `Earlier` ke baad `Later` din ke aakhir me pahunchta hai.
- **History ke arrays ko badalna.** Move agar purane array par `splice` kare, to rakha hua har order uske saath badal jaata hai.
- **Room ko screen par ginna.** Filter laga ho to bhara hua din aadha khaali dikhta hai.

## Poora solution

[[code-tabs]]
