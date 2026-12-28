## Idea

Jo dash tum type karte ho wo bas ek akshar hai. Browser ko nahi pata ki paanch lines ek saath hain. List ke tag se use pata chal jaata hai, aur wo tumhare teen kaam karta hai: dots ya numbers banata hai, lambi lines ko saaf se andar khiskata hai, aur screen reader (page ko bol kar padhne wala program) shuru karne se pehle "list, 5 items" bol paata hai.

## Kaunsi list?

Ek sawaal poochho: **lines ko mila doon, to kya matlab badlega?**

- Pehle cap ho ya torch, bag wahi hai. `<ul>` lagao, yaani *unordered* list.
- Gate par pahunchne se pehle bus me nahi baith sakte. `<ol>` lagao, yaani *ordered* list.

Dono me item ek hi tarah ka hai, `<li>`:

```html
<ol>
  <li>Meet at the college gate</li>
  <li>Give your name to Farhan</li>
</ol>
```

Code me koi number nahi hai. In dono ke beech ek naya `<li>` rakho, aur Farhan bina kuch type kiye 3 ban jaata hai.

## Aam galtiyan

- **Number text me reh gaya.** `<li>1. Meet at the college gate</li>` page par `1. 1. Meet at the college gate` dikhata hai. Ek browser ne banaya, ek tumne type kiya.
- **Steps ke liye dots wali list.** Page theek dikhta hai, par padhne wale ko ab nahi dikhta ki order zaroori hai.
- **Saari lines ek hi `<li>` me.** Tab wo ek item wali list hai. Har line ko apna `<li>` aur `</li>` chahiye.
- **Heading list ke andar.** `<ul>` ya `<ol>` ke theek andar sirf `<li>` aa sakta hai. Heading list ka naam hai, isliye wo upar rehti hai.
- **Purani lines neeche reh gayin.** Tumne copy kiya aur hatana bhool gaye. Kaam ke baad page ko ek baar phir dekho.

## Poora solution

[[code-tabs]]
