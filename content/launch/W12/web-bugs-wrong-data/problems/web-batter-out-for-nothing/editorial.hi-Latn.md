## Humne kya dekha

Kahin laal line nahi, log me koi error nahi. Har status `200` hai. App ko pakka lagta hai ki sab theek hai, aur data galat hai. Yaani status madad nahi karta, to hum body padhte hain.

## Agla sawaal

Pehle Meenal ka save. Galti page ki hai ya server ki? Network panel dikhata hai kya gaya aur kya wapas aaya:

```
PATCH /api/players/10  {"remark":"b Kulkarni","runs":0}
200  {"id":10,"name":"Rohan Pawar","score":"Yet to bat","remark":"b Kulkarni"}
```

Page ne `0` bheja. Jawab me wo pehle se gum hai, to galti server me hai. `0` ki jagah `4` ho to wahi raasta chalta hai. Jab ek value chale aur doosri nahi, to poochho ki doosri me khaas kya hai. `0` aur khaali text `""` me ek baat same hai: test me JavaScript dono ko "nahi" maanta hai.

Ab `0` ke peeche chalo. Route use aage jaane deta hai. `data/innings.js` me `change` kehta hai `runs || batter.runs`: 0 matlab "nahi", to purani value rah jaati hai. Phir `lib/row.js` me `toRow` poochhta hai `batter.runs ? … : "Yet to bat"`, aur usi gaddhe me dobara girta hai. Ek report ke liye do jagah. Ek hi theek karoge to page pehle jaisa hi dikhega.

Phir Vikas. Sabse achha clue usne khud diya: "sabke liye, restart karne tak". Jo restart tak rahta hai wo memory me rahta hai. `/api/top` sirf padhta hai, to badalta kya hai? `bestThree` `batters.sort(…)` chalata hai, aur `sort` nayi list nahi banata. Jo list mili usi ke elements ko idhar-udhar karta hai, aur hamare paas wahi ek list hai.

## Theek kaise kiya

Sawaal exact poochho. `??` sirf `undefined` aur `null` par kaam karta hai:

```js
batter.runs = runs ?? batter.runs;
batter.remark = remark ?? batter.remark;
```

Row me sirf `null` ka matlab hai ki batting nahi ki: `batter.runs === null`. Top list ke liye pehle `filter`. Wo nayi list deta hai, aur use sort kar sakte hain. `[...batters].sort(…)` ya `batters.toSorted(…)` bhi yahi karte hain.

## Jo repair sirf sahi lagte hain

- **Sirf dikhne wali line.** `"0"` ab dikh sakta hai, par 0 list me pahunchta hi nahi.
- **Dono fields jaise aaye waise rakhna**, `batter.runs = runs`. 0 save ho gaya. Par agla remark bina runs ke jaata hai, aur score mita deta hai.
- **Runs theek karna, remark nahi.** Wahi galti, agli line. Ek baar kism pata chal jaaye, to uske bhai dhundho.
- **Copy ko ulta sort karke `reverse()`.** Sabse bada pehle hai, par 25 runs wale do batters ab galat order me khade hain.

## Agli baar jaldi kaise dikhe

Har field ko uski sabse chhoti value se try karo: `0`, khaali text, khaali list. Data ke paas `||` aur `x ? … : …` padho to zor se bolo ki 0 ka kya hoga. Aur padhne wale har address ko do baar bulao, beech me koi doosra: `GET` ke baad sab waisa hi rahna chahiye jaisa tha.

[[code-tabs]]
