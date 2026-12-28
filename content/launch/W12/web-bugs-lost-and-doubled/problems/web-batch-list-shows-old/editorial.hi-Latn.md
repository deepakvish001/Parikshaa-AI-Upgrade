## Humne kya dekha

Do reports, aur dono baar aisi list jo wahan nahi honi chahiye. Lagta hai ek hi bug hai. Network panel kehta hai do hain. Pehle Kabir:

```
PUT /api/students/3/batch           {"roll":3,"name":"Kabir Khanna","batch":"evening"}
GET /api/batches/morning/students   [ … {"roll":3,"name":"Kabir Khanna"} … ]
GET /api/students/3                 {"roll":3,"name":"Kabir Khanna","batch":"evening"}
```

Page wahi dikhata hai jo use milta hai, to yahan uski galti nahi. Server ek hi student ke baare me do jawab deta hai.

## Agla sawaal

**Har jawab kahan se aata hai?** `/api/students/3` register padhta hai. List `lib/lists.js` se aati hai, jahan list ek baar padhkar ek `Map` me rakhi jaati hai. Ye cache hai, aur achha cache hai: register slow hai. Par jo copy rakhta hai use ye bhi batana hota hai ki wo kab purani ho gayi. Naya student ye batata hai, `forget(...)` se. Move kabhi nahi batata. Restart memory khaali kar deta hai, isliye agle din Kabir sahi tha.

**Ab jaldi wale clicks.** Mrs. Rao ke liye har ek jawab sahi hai. Baat time ki hai, page taiyaar hone ke baad milliseconds me:

```
 13   asks for morning
 43   asks for evening
 62   evening is here: Deven, Gauri
111   morning is here: Asha, Bilal, Kabir, Mary
```

Jawab sawaalon ke order me nahi aate. Morning pehle maanga gaya aur aakhir me aaya, aur page jo aata hai use dikha deta hai. Heading click par turant badal gayi thi, isliye dono ab mel nahi khaate. Baad me morning list memory me hoti hai aur jaldi aati hai: isliye ye sirf use dikhta hai jo subah sabse pehle aata hai.

## Theek kaise kiya

Move ke baad do lists jhoothi hain, purani wali aur nayi wali. `routes/students.js` me:

```js
const moved = await moveStudent(student.roll, batch);
forget(student.batch);
forget(batch);
```

Ye `await` ke baad hai. Us se pehle hota to beech me koi list maang sakta tha, aur purani list phir se rakh li jaati.

Page par `showStudents` yaad rakhta hai ki kiske liye maanga tha, aur jawab aane par phir dekhta hai:

```js
const batch = chosen;
const students = await ask(`/api/batches/${batch.id}/students`);
if (batch !== chosen) return;
```

Purani request ko `AbortController` se rok dena bhi utna hi achha hai.

## Jo repair sirf sahi lagte hain

- **Sirf wo batch bhoolna jise usne chhoda.** Leena ki list sahi hai. Par agar evening list pehle khuli thi, to Kabir ab kisi bhi list me nahi hai.
- **Kuch bhi na rakhna.** Har list sahi hai, aur har baar slow register phir se padha jaata hai. `/api/health` me `reads` ye dikhata hai.
- **Maangne se pehle 150 ms rukna.** Do bahut jaldi wale clicks ek sawaal ban jaate hain. Doosra click ek pal baad ho to late jawab phir jeet jaata hai. Time ek andaaza hai, order nahi.
- **Load hote waqt koi click na lena.** Mrs. Rao Evening batch dabati hain aur kuch nahi hota.

## Agli baar jaldi kaise dikhe

Har cache ke liye un sab kaamon ki list likho jo use jhootha banate hain, aur code me har ek ko dhoondho. Test me: maango, badlo, phir maango.

Page ke liye ek jawab ko jaan-boojhkar slow karo. Click ke andar har `await` ke peeche ek sawaal hai: kya insaan ab bhi yahi dekhna chahta hai?

[[code-tabs]]
