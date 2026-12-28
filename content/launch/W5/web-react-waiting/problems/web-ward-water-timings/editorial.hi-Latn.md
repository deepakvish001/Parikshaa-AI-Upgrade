## Idea

Khaali list ke do matlab ho sakte hain: "abhi kisi ne jawab nahi diya" aur "jawab hai: kuch nahi". Jo insaan balti lekar khada hai, use pata hona chahiye ki kaun sa sach hai. Isliye component ko rows se zyada yaad rakhna hai. Use ye bhi pata ho ki jawab aaya ya nahi, aur kya wo failure tha.

## Kadam dar kadam

**1. "Abhi jawab nahi" ko apni value do.**

```tsx
const [rows, setRows] = useState<Supply[] | null>(null);
const [failed, setFailed] = useState(false);
```

`null` kehta hai ki kuch nahi aaya. `[]` kehta hai ki office ne jawab diya, aur jawab khaali hai. Ab TypeScript bhi madad karta hai: `null` ko sambhale bina tum `rows` list ko de hi nahi sakte.

**2. Component page par aate hi poochho.**

```tsx
useEffect(() => {
  getTimings(ward).then(setRows, () => setFailed(true));
}, [ward]);
```

`then` do functions leta hai: ek jawab ke liye, ek failure ke liye. Inme se theek ek chalta hai.

**3. Ek baar me ek hi cheez return karo.** Har `if` function se bahar nikal jaata hai, isliye do messages kabhi saath nahi dikhte. Order zaroori hai: pehle failure, phir "abhi jawab nahi", phir khaali list, aur jo bacha wo rows hain. Failure sabse pehle isliye, kyunki uske baad bhi `rows` `null` hi hota hai.

**4. Naya ward.** Page `key` badalta hai, to React purana component hata kar naya banata hai. Dono states apne aap phir se shuru hoti hain.

## Aam galtiyan

- **`[]` se shuru karna.** Thodi der ke liye page logon se kehta hai ki aaj paani nahi aayega. Ye chup rehne se bhi bura hai.
- **`rows.length === 0` ko waiting ka test banana.** Ward 9 phir hamesha wait karta hai, kyunki uska jawab hi khaali list hai.
- **Wait ko sirf `then` me khatam karna.** Failure par waiting text error ke saath pada rehta hai. `finally` lagao, ya yahan ki tarah waiting ko baaki values se nikaalo.
- **Failure ko `[]` bana dena.** "Hume pata nahi" badal kar "supply nahi hai" ho jaata hai, jo sach nahi hai.

## Ek aur shakal

Ek hi state jisme har haalat ka naam ho, `{ is: "waiting" }`, `{ is: "failed" }` ya `{ is: "done", rows }`, utni hi achhi chalti hai. Phir galat milawat likhi hi nahi ja sakti.

## Poora solution

[[code-tabs]]
