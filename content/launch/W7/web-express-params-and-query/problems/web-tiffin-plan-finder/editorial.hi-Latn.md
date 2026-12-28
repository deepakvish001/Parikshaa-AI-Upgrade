## Idea

Query ki har value text hoti hai. `"false"` paanch letters ka text hai, aur jo text khaali nahi wo true gina jaata hai. Isliye `if (veg)` `veg=true` ke liye sahi hai aur `veg=false` ke liye theek ulta.

Doosra idea kaam ka kram hai: pehle saari values jaancho, phir filter karo. Dono ko mila do to ek kharab value chupke se nikal sakti hai.

## Ek-ek kadam

**1. Har value ko tab jaancho jab wo abhi text hai.** Teen rules hain: do me se ek word, sirf digits, khaali nahi. `undefined` teeno me chalta hai, kyunki filter ka na hona galti nahi hai.

Do baar diya gaya filter list ban kar aata hai. List `[undefined, "true", "false"]` me nahi milti. Price ka test use `"900,900"` bana deta hai, aur comma par wo fail ho jaata hai. Sirf `area` me `typeof` se poochhna padta hai.

**2. Kisi bhi plan ko dekhne se pehle `400` do.** Ab isse fark nahi padta ki baaki filters ke baad kya bachta hai.

**3. Ek hi baar filter karo, har filter ki ek line.** Har line ek jaisi hai: diya nahi gaya, ya match karta hai. `veg === "true"` text se asli `true` ya `false` banata hai, aur `&&` lines ko jodta hai.

## Aam galtiyan

- **`Boolean(req.query.veg)`** `"false"` ke liye bhi `true` deta hai.
- **`Number(maxPrice)`, phir `if (maxPrice)`.** Text `"0"` true gina jaata hai, par number `0` nahi. Filter kho jaata hai, aur jo customer kuch dena nahi chahta use 3600 rupaye wale plans dikhte hain. `=== undefined` se poochho.
- **Test ke liye `Number.isNaN(Number(maxPrice))`.** `Number("")` ka jawab `0` hai aur `Number("2.5")` ek number hai, isliye dono nikal jaate hain.
- **Koi plan na bache to jaldi me `return res.json([])`.** Uske baad wale filters kabhi jaanche hi nahi jaate.

## Poora solution

[[code-tabs]]

Filters bahut saare hon to kaam par log sahi values ko ek hi jagah likhte hain, `zod` jaise package se.
