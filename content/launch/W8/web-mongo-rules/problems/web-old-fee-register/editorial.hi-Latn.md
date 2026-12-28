## Idea

Purane data par naye rules lagana **kram** ka khel hai. Pehle data ko theek karo, phir rules chalu karo. Jab tak ek number do baar hai tab tak unique index nahi ban sakta: `createIndex` error 11000 ke saath fail hota hai, aur program ke paas wo rule hota hi nahi.

[[code-tabs]]

## Kadam dar kadam

1. **Doubles ko hatao.** `paidOn` se sort karo, sabse nayi pehle, to har number ki pehli receipt rehti hai. Baaki har ek pehle `doubles` me copy hoti hai aur uske baad hi delete hoti hai. In do kadmon ke beech bijli chali jaaye to receipt dono jagah hoti hai, par khoti kabhi nahi.
2. **Text ko number banao**, par sirf wahi jo pakka padha ja sakta hai. `"by cheque"` kitne ka tha, ye koi andaaza nahi laga sakta.
3. **Unique index banao.**
4. **Validator lagao**, `validationLevel: "moderate"` ke saath.

## Aisa start jo kuch na bigaade

`prepare` roz chalta hai. Saaf register par kadam 1 aur 2 ko karne ko kuch nahi milta. Unhi rules ke saath `createIndex` aur `collMod` kuch nahi badalte. Copy `upsert` wala `replaceOne` hai, isliye beech me ruke start ki chhodi hui copy bas dobara likh di jaati hai. `insertOne` wahan liye hue `_id` par fail ho jaata, us start par bhi aur uske baad har start par.

## Moderate ka matlab

Aam level, `strict`, me har update ke baad document sahi hona chahiye. Tab do galtiyon wali receipt ko ek ek galti karke kabhi theek nahi kiya ja sakta. `moderate` me database us document ke update ko check nahi karta jo update se **pehle** hi toota tha. Nayi receipts aur purani sahi receipts hamesha ki tarah check hoti hain. Yaani jis din `F-103` sahi ho jaati hai, rules us par bhi lag jaate hain.

## Tooti receipts dhundhna

`$jsonSchema` filter me bhi chalta hai. `$nor` use ulta kar deta hai: wo sab jo fit **nahi** hote. List wahi rules istemaal karti hai jo validator ke hain, isliye dono me kabhi fark nahi aa sakta.

## Aam galtiyan

- **Index sabse pehle, `catch` ke andar.** Program start hota hai aur sab theek dikhta hai, par rule hai hi nahi, aur agla double andar aa jaata hai.
- **Doubles ko delete karna.** Receipt payment ka saboot hai. Use doosri jagah rakho, taaki baad me koi dekh sake.
- **`validationLevel` chhod dena.** Office sahi disha me ek kadam uthata hai aur use `422` milta hai.
