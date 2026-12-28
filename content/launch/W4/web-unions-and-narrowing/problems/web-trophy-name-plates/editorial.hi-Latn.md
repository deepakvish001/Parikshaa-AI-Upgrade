## Idea

Yahan `string | null` me do nahi, teen baatein hain: naam, khaali text aur `null`. Aakhri do dono "kuch nahi" jaise dikhte hain, aur `if (plate)` unhe ek jaisa maanta hai. School nahi maanta: ek captain jawab de chuka, doosra nahi. Isliye theek wahi value poochho.

## Kadam dar kadam

**1. Error padho.** `Argument of type 'string | null' is not assignable to parameter of type 'string'` kehta hai ki `engrave` ko naam chahiye, aur kabhi-kabhi use `null` milta hai. `Engrave: null` wahin se aaya.

**2. Cases ko ek-ek karke nikaalo.**

```ts
if (plate === null) return "Still to ask";
if (plate === "") return "Leave it blank";
return engrave(plate);
```

Pehli line ke baad type `string` hai, isliye `engrave` khush hai. TypeScript tumhe wahin rukne deta: doosri line captain ke liye hai, compiler ke liye nahi, kyunki `""` bhi ek `string` hai.

**3. Ginti me bhi wahi sawaal.** `filter((cup) => cup.plate === null)` unhe rakhta hai jinhone jawab nahi diya. Ginti aur naam ek hi list se aate hain, isliye hamesha mel khaate hain.

**4. Form ko jawab me badlo.** Tick box pehle, kyunki wahi jeetta hai. Phir trim. Khaali field ka matlab hai ki naam wapas le liya gaya, aur wo `null` hai, `""` nahi.

## Aam galtiyan

- **`plate ? engrave(plate) : "Still to ask"`.** Chhota hai aur compile hota hai, par us captain se dobara poochhta hai jise khaali plate chahiye thi.
- **`filter((cup) => !cup.plate)`.** Ginti me wahi chook: plate kehti hai `Leave it blank`, aur upar ki line use ab bhi maangti hai.
- **Field khaali hone par `typed.trim()` lautana.** Wo `""` hai, to naam mitaane se khaali plate ka order chala jaata hai.
- **`plate!`.** Ye `null` ko type se hatata hai, data se nahi. Test bhool gaye to koi nahi batayega.

## Poora solution

[[code-tabs]]
