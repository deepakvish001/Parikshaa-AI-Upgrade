Ek plant nursery do price tables dikhati hai. Heading dabao to usse sort hota hai, phir dabao to order ulat jaata hai. Headings aur `aria-sort` ban chuke hain. **`sort.ts` me `sortBy` likho.** Baaki files fixed hain.

`sortBy(rows, key, order)` rows ko unke field `key` se sort karke deta hai:

- `"up"` me sabse chhota pehle, `"down"` me sabse bada. Numbers number ki tarah sort hote hain, yaani `90` `120` se pehle. Text A se Z tak; har naam capital letter se shuru hota hai.
- Jo field `null` ya `undefined` hai wo sold out hai. Aisi rows **dono orders me aakhir me** aati hain. `0` price wala plant free hai.
- Barabar rows dono taraf `rows` wale order me rehti hain. Nayi list do.

**Types sahi baithne chahiye.** `key` sirf us field ka naam ho sakta hai jo rows me sach me hai, isliye galat likha `"prise"` roka jaata hai. Plants andar to plants bahar. `rules.ts` me aisi calls hain jinhe types ko rokna hai, har ek `@ts-expect-error` ke neeche. Tumhari types ne kisi ko jaane diya to wo comment khud error ban jaata hai, aur type error ke saath Submit pass nahi hota. `sort.ts` me `any` ya `as` mat lagao.

**Example.** `Price` dabao: `Free` Tulsi pehle aati hai, phir `₹90` ka Rose. Money plant aur Hibiscus dono `₹120` ke hain aur apne order me rehte hain. Jasmine aur Curry leaf `Sold out` hain, sabse aakhir me.
