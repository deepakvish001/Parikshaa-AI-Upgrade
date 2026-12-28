## Idea

`skip(1580)` koi chhalaang nahi hai. Database 1580 entries ke paas se guzarta hai, unhe phenk deta hai, aur tab dena shuru karta hai. Page 1 par 20 padhta hai, page 80 par 1600, aur insurance wala har kadam par zyada kharcha karwata hai.

List hilte hi ye galat bhi ho jaata hai. Upar ek naya job aa jaaye to "20 chhodo" ka matlab doosre jobs ho jaata hai: page 1 ka aakhri job page 2 par sabse pehle phir aata hai.

Isliye gino mat. **Bookmark rakho**: pichhla page kahan khatam hua. Index sorted hota hai, isliye database seedhe us jagah ja sakta hai aur wahin se aage padh sakta hai.

## Ek-ek kadam

**1. Aisa order jisme barabari na ho.** Chaalis jobs ka din ek ho sakta hai. `_id` har ek ka alag hai, isliye `{closedOn: -1, _id: -1}` me koi shak nahi ki agla kaun hai.

**2. Bookmark me poora order.** Jo aakhri job dikha, uski dono values cursor me jaati hain.

**3. Uske baad kya aata hai?** Koi bhi purana din, ya usi din ke chhote number:

```js
{ closedOn: { $lte: day }, $or: [{ closedOn: { $lt: day } }, { _id: { $lt: no } }] }
```

`$lte` batata hai ki index me kahan se shuru karna hai, `$or` dikhaye ja chuke jobs chhod deta hai, aur `limit` padhna rok deta hai. Do queries, pehle us din ke bache hue aur phir purane din, wo bhi sahi hai.

**4. Ek zyada maango.** 21 mile to ek page aur hai. 20 ya kam mile to yahi aakhri hai.

**5. Jo wapas aaye us par shak karo.** Cursor caller ke haathon se guzarta hai, isliye use karne se pehle check karo. Date ko phir se `Date` banana hai: text se compare karo to MongoDB ko koi date kabhi nahi milti, aur error bhi nahi aata.

## Skip kab theek hai?

| | Skip | Bookmark |
|---|---|---|
| "Page 37 par jao" | haan | nahi, sirf agla |
| Gehre page ka kharcha | badhta hai | wahi rehta hai |
| Beech me list badle | dohrata aur chhupata hai | sahi rehta hai |

Office ke kisi tool ki chhoti list ke liye skip simple hai aur kaafi hai. Feeds, exports aur lambi history ke liye bookmark use karo.

Bookmark list ki photo nahi kheenchta. Koi job der se **purane din par** likha jaaye to wo phir bhi dikhega, agar uski jagah abhi aage hai.

## Aam galtiyan

- **Sirf din par `$lt`** us din ke bache hue jobs kho deta hai; **`$lte`** kuch ko dobara dikhata hai, ya aage hi nahi badhta.
- **Cursor jisme skip ka number chhupa ho.** Wo naye kapdon me skip hi hai.
- **"Page bhara hai, matlab aur bhi hai."**

## Poora solution

[[code-tabs]]
