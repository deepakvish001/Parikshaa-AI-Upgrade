## Idea

Ek download ke **do naam** hote hain. Ek batata hai ki file hamari disk par kahan hai (`hindi-2026.txt`), doosra wo jo buyer ko dikhta hai. Caller dono me se kuch nahi bhejta: wo `id` bhejta hai, hum use list me dhoondhte hain, aur dono naam hamari apni list se aate hain. Tab address kabhi aisi file par nahi ja sakta jo humne sochi hi nahi thi.

## Ek-ek kadam

**1. Id dhoondho.** List me nahi hai to 404, aur disk ko hum chhoote bhi nahi.

**2. Download ki tarah bhejo.** `Content-Disposition: attachment` browser se kehta hai ki dikhao mat, save karo. Header me sirf seedhe letters ja sakte hain, isliye Hindi doosre roop me jaati hai, `filename*=UTF-8''`, jisme har byte percent-encoded hota hai. `res.download` dono ke liye sahi roop likhta hai:

```js
res.download(list.file, list.name, { root: "lists" }, callback);
```

`root` tay folder hai, `list.file` uske andar ki file.

**3. Maan kar chalo ki file gayab ho sakti hai.** List aur folder do alag cheezein hain, aur ek din dono me farak aayega. Aakhri argument bhejna khatam hone par bulaya jaata hai, aur fail hua ho to error ke saath. Agar abhi kuch nahi gaya (`res.headersSent` false hai) to saaf 404 dene ka waqt hai. Error khud hamare log me jaata hai: usme path hota hai, jo hamare kaam ka hai aur kisi aur ke matlab ka nahi.

Buyer beech me page band kar de to bhi callback ko error milta hai, par headers kab ke ja chuke hain. Tab jawab dene ki koshish bas ek aur error degi.

## Aam galtiyan

- **Header haath se banana.** `filename="${name}"` English ke liye chalta hai. Hindi par Node header ko mana kar deta hai: 500 milta hai, ya server hi ruk jaata hai.
- **Callback nahi dena.** Tab Express ek HTML page bhejta hai jisme server ka poora path dikhta hai.
- **File milne se pehle `res.attachment(name)`.** Header response par reh jaata hai, to browser 404 ko price list bana kar save karta hai. `res.download` use tabhi lagata hai jab file ho.
- **Id se file ka naam banana.** Aaj ki files par baith jaata hai aur agli file par toot jaata hai.

## Poora solution

[[code-tabs]]
