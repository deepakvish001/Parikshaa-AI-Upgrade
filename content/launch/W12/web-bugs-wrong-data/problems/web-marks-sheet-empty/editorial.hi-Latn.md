## Humne kya dekha

Asha ka naam hai, uske marks nahi. Kuch laal nahi, log me kuch nahi, aur status `200` hai. To body padhte hain:

```
GET /api/students/66f0a1b2c3d4e5f600000101  200
{"roll":1,"name":"Asha Kulkarni","marks":[]}
```

Page sach bol raha hai: server ko student mila, marks nahi mile. Jo query kuch nahi dhoondh paati, wo error nahi deti. Wo khaali list deti hai.

## Agla sawaal

Marks hain to sahi, kyunki Algebra ki list unhe dikhati hai. To sawaal ye nahi ki "gaye kahan", sawaal hai "humne dhoondha kya". Sabse accha suraag report me hi hai: Monday ko diya mark sheet par dikhta hai par test ki list me nahi. Purane marks ka ulta hai. Yaani marks do tarah ke hain. Database se dono ka ek-ek print karo:

```
{ test: new ObjectId('66f0a1b2c3d4e5f600000201'),
  student: new ObjectId('66f0a1b2c3d4e5f600000101'), marks: 38 }
{ test: new ObjectId('66f0a1b2c3d4e5f600000203'),
  student: '66f0a1b2c3d4e5f600000101', marks: 44 }
```

Yahi hai. Purane mark me `student` ek ObjectId hai. Naye me wo text hai, wahi 24 letters aur digits. Database ke liye ye utne hi alag hain jitne `5` aur `"5"`.

Address ya JSON se jo bhi aata hai wo text hota hai, kyunki JSON me ObjectId hota hi nahi. Kisi ko use badalna padta hai, ek baar.

## Theek kaise kiya

`findById` use badalta to hai, par sirf apni khoj ke liye. Uske baad do routes usi text ke saath aage chalte hain jo unhe mila tha: ek usse dhoondhta hai, doosra use save karta hai. Dono ke paas mila hua document pehle se hai, aur uski `_id` sahi tarah ki hai:

```js
res.json({ roll, name, marks: await marksOfStudent(student._id) });
```

```js
await saveMark(_id, found._id, marks);
```

## Jo repair sirf sahi lagte hain

- **Sirf sheet.** Asha ke purane marks laut aaye, aur lagta hai report khatam. Par naya mark ab bhi text ke saath save hota hai, aur ab wo kisi bhi list ko nahi milta.
- **Dono tarah padhna.** `$in: [text, id]` se dhoondho aur test ki list me text ko palat do. Har screen sahi dikhti hai, jab tak teacher koi purana mark theek na kare. Purane ki khoj text se hoti hai, kuch nahi milta, aur usi student ka doosra mark jud jaata hai.
- **Route ki pehli line me `new ObjectId(req.params.id)`.** Sahi id par chalta hai. `/api/students/asha` par ye throw karta hai, aur galat address `404` ki jagah `500` ban jaata hai.

## Agli baar jaldi kaise dikhe

Jab koi list khaali ho aur honi nahi chahiye, filter ko us document ke saath print karo jo use milna chahiye tha, `console.log` se, page par nahi. Log ek ke aas-paas `new ObjectId('…')` likhta hai aur doosre ke aas-paas sirf quotes. Page par dono ek jaise dikhte hain.

Aur ek border rakho: text wahin ObjectId ban jaaye jahan request andar aati hai, aur uske aage sirf ObjectId chale. Database me ye rule hota ki `student` hamesha `objectId` ho, to Monday ka pehla galat mark hi mana ho jaata, ek error ke saath jiska `errInfo` field ka naam bataata.

[[code-tabs]]
