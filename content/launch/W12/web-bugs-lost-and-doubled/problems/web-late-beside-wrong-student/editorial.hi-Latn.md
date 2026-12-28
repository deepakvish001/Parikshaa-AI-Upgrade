## Humne kya dekha

Ek hi page ki do log shikayat karte hain, isliye ek-ek karke dekhte hain. Pehle Meera ka Tuesday, saath me Yusuf ke liye ek tick:

| line | pehle | Asha ko hatane ke baad |
|---|---|---|
| 1 | Asha | Yusuf |
| 2 | Yusuf, tick | Kabir, tick |
| 3 | Kabir, `late` | Neha, `late` |

Naam ek line upar khisak gaye. Note aur tick hile hi nahi. **Wo line ke hain, student ke nahi.**

Phir Dinesh ki shikayat. Page kholte hain aur kuch nahi chhute: das second baad `Lists sent by the office: 251`. Yaani ek second me kareeb 25 lists, aur ek jawab 40 ms leta hai. Matlab pichhla jawab aate hi agla sawaal nikal jaata hai.

## Agla sawaal

Pehli ke liye: **React ko kaise pata ki kaunsi row kaunsi hai?** Note row ki apni state me rehta hai. List dobara draw hoti hai to React purani aur nayi rows ko unki `key` se milata hai, aur purani row apni state rakhti hai.

Doosri ke liye: **jawab aane se aisa kya badalta hai ki page phir se poochhta hai?** Effect tab dobara chalta hai jab uski dependencies ki list me kuch pichhli baar se alag ho. Isliye us list ki har cheez ke liye poochhte hain: kya wo alag hai, ya sirf nayi banayi gayi hai?

## Kahan tha

**`roll-list.jsx` me** key list me jagah thi:

```jsx
<StudentRow key={index} line={index + 1} student={student} onRemove={onRemove} />
```

Pehle Kabir number 2 tha (0 se ginkar). Baad me Neha number 2 hai. React ke liye ye wahi row hai jisme naya student aa gaya, isliye `late` wahin rehta hai. Jo row jaati hai wo aakhri wali hai. Repair hai aisi key jo student ki ho:

```jsx
<StudentRow key={student.roll} line={index + 1} student={student} onRemove={onRemove} />
```

**`app.jsx` me** effect `wanted` par tika tha, aur `wanted` component ke andar likha tha:

```jsx
const wanted = { branch: BRANCH, batch };
```

Har draw ek naya object banata hai. Usme words wahi hain, par React `Object.is` se compare karta hai, aur do objects kabhi ek nahi hote. Isse chakkar poora ho jaata hai: list aati hai, state badalti hai, page draw hota hai, `wanted` naya hai, effect phir poochhta hai. Repair me object wahin banta hai jahan use hota hai, aur effect sirf text par tika hai:

```jsx
askRollCall({ branch: BRANCH, batch }).then((list) => {
```

```jsx
}, [batch]);
```

`"Morning"` barabar hai `"Morning"` ke, aur chakkar toot gaya.

## Jo repair sirf sahi lagte hain

- **`key={Math.random()}`.** Ab kuch nahi jump karta, kyunki kuch bachta hi nahi: har draw saari rows phenk deta hai, unke notes ke saath.
- **`key={student.name}`.** Subah sab theek. Shaam ke batch me Riya Patil naam ke do students hain, aur kisi ko hatane ke baad page unme se ek ko do baar dikhata hai.
- **Sirf notes ko roll number se rakhna.** Meera ki shikayat door ho gayi, par ticks ab bhi jump karte hain.
- **Effect ke liye khaali list `[]`.** Meter hamesha 1 par rehta hai, aur **Evening** hamesha intezaar karta hai.
- **List aate hi sort karna, `[batch, order]` ke saath.** Page par sab sahi dikhta hai. Sirf meter batata hai ki order badalne par har baar office se phir poochha jaata hai.

## Agli baar jaldi kaise dikhe

Ek row me kuch likho, phir uske upar wali row hatao. Isme paanch second lagte hain aur ye galti kisi bhi list me mil jaati hai. Jo list kabhi nahi badalti wo ise chhupa leti hai, aur key me index ho to React koi warning nahi deta.

Effects ke liye das second haath mat lagao aur meter dekho; asli server wale app me network panel dekho. Shaant page kuch nahi poochhta. Aur dependencies ek-ek karke padho: text ya number safe hai, par component me bana object, array ya function har draw par naya hota hai.

[[code-tabs]]
