## Idea

Ek document ka ek update ek hi kadam hai: beech me koi nahi aata. **Do** updates do kadam hain, aur unke beech duniya badal sakti hai. Isliye har update apne filter me wo condition saath lekar chalta hai jo use usi pal me sahi banati hai.

[[code-tabs]]

## Ek aur

1. *Row hai? To ginti badhao.* Filter me `"rows.cls": cls` hai, aur `$` wahi row hai jo use mili.
2. *Ab bhi row nahi hai? To ek jodo.* List par `"rows.cls": { $ne: cls }` ka matlab hai ki **kisi bhi** row me ye class nahi hai. Das monitors yahan saath pahunche to pehla row jodta hai, aur baaki nau ke liye filter ab fit nahi hota.
3. *Dono fit nahi hue?* To ya wo din hai hi nahi, ya row kadam 1 aur 2 ke beech aa gayi. Hum din ko dhundhte hain. Wo hai to phir se shuru karte hain, aur ab kadam 1 fit hota hai.

## Ek kam

Filter ko ek hi row me class **aur** zero se bada number chahiye, isliye `$elemMatch`. 3 par paanch log ek saath wapas lete hain: teen ko zero se bada number milta hai, do ko kuch nahi.

Phir `$pull` row hatata hai, par tabhi jab wo ab bhi 0 par ho. Beech me kisi ne "ek aur" daba diya to wo 1 par hai aur rehti hai. Isiliye `$pull` me `late: 0` likha hai, sirf class nahi. Ek pal ke liye row 0 ke saath dikh sakti hai; jawab jaane tak wo hat chuki hoti hai.

## Ek aur tareeka

Update stages ki ek list bhi ho sakta hai, yaani pipeline. `$cond`, `$map` aur `$concatArrays` se ek hi update keh sakta hai "class list me hai to ek badhao, warna row jodo". Isme doosri koshish nahi chahiye, par ise padhna mushkil hai.

## Aam galtiyan

- **Dhundho, JavaScript me badlo, wapas likho.** Das monitors wahi purani rows padhte hain, aur nau press kho jaate hain.
- **`$push`, aur filter me sirf din.** Das monitors ne dekha ki row nahi hai, isliye das rows ban jaati hain.
- **Condition sahi, par doosri koshish nahi.** Row ek hi hai, par baaki monitors ko "aisa din nahi" sunne ko milta hai, aur unke press gayab.
- **`$inc` se 0 tak, aur bas.** Class register me padi rehti hai jabki koi late nahi hai.
- **`upsert: true`.** Ye naya *document* banata hai, list me nayi row kabhi nahi. Yahan wo usi din ko dobara insert karne ki koshish karega aur fail hoga, ya aisa din bana dega jo kisi ne maanga nahi.
