## Idea

Do tareeke tum jaante ho: ek ke baad ek, aur sab ek saath. Asli kaam zyada-tar inke beech me hota hai: **ek baar me thode se**.

Bags ke baare me mat socho. Machines ke baare me socho. Machine ek hi seedha kaam karti hai: agla bag lo, dho do, phir agla lo, jab tak koi na bache. Ye `await` wala seedha loop hai, ek ke baad ek. Aise teen loops shuru karo, to har waqt teen bags andar hote hain.

## Ek-ek kadam

**1. Ek hi saanjha counter.** Saare loops wahi `next` padhte hain:

```js
const place = next;
next += 1;
```

Kya do machines ek hi bag utha sakti hain? Nahi. JavaScript ek waqt me code ka ek hi tukda chalata hai aur sirf `await` par doosre tukde ko mauka deta hai. In do lines ke beech aisa koi mauka nahi hai.

**2. Jagah hi yaaddasht hai.** Har machine apni slip `slips[place]` me likhti hai. Isliye farq nahi padta ki kaun sa bag pehle taiyaar hua, ya room A-12 ne do bags bheje.

**3. `try` loop ke andar.** Error ek bag ka hota hai. Use pakda, likha, aur loop aage chala.

**4. Machines ka intezaar karo, bags ka nahi.** `Array.from({ length: machines }, runMachine)` loops shuru karta hai, aur `Promise.all` tab tak rukta hai jab tak har ek ko dher khaali na mile. Bag na ho to wo turant khatam ho jaate hain.

## Doosra tareeka: `Promise.race`

Chalti hui dhulai ko ek `Set` me rakho; har ek khatam hone par khud ko nikaal leti hai. `Set` bhar jaaye to pehli ke khatam hone tak ruko:

```js
if (running.size >= machines) await Promise.race(running);
```

`Promise.race` usi ke saath settle hota hai jo sabse pehle settle ho, achha ho ya bura. Isliye har dhulai ka error `Set` me daalne se pehle pakad lo.

## Aam galtiyan

- **Teen-teen ke batch.** Do machines tab tak khaali khadi rehti hain jab tak batch ka sabse dheema bag bahar na aaye. Chautha bag tab `3 out` kehta hai.
- **`await running.shift()`.** Ye sabse purane bag ka intezaar karta hai, pehli khaali machine ka nahi.
- **`slips.push(…)`.** Slips khatam hone ke order me aati hain, galat bags par.
- **Poore loop ke bahar `try`.** Ek kharab bag ke baad wo machine poori shaam ke liye band. Teen kharab bags, aur baaki kabhi nahi dhulte.

Kaam par isi tarah tum 5,000 mails bhejte ho ya 800 photos chhoti karte ho, bina doosre server ko giraaye. Log aksar `p-limit` jaisa chhota package lagate hain; ab tum jaante ho ki uske andar kya hai.

## Poora solution

[[code-tabs]]
