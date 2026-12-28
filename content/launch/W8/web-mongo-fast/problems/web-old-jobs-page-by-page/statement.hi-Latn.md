Ek insurance wala repair shop ke band ho chuke jobs ke pages palat raha hai. Wo jitna andar jaata hai, database utna hi zyada padhta hai, aur beech me koi job band ho to use ek job do baar dikhta hai. **`pages.js` dobara likho.** Baaki files taiyaar hain.

`GET /old` pehla page deta hai, `GET /old?after=…` uske baad wala. Dono `page(after)` ko bulate hain; pehle page ke liye `after` `undefined` hai.

```json
{"jobs": [{"_id": 1149, "gadget": "Wet grinder", "closedOn": "2026-02-28T00:00:00.000Z"}], "next": "…"}
```

- Ek page par 20 jobs: sabse naya `closedOn` pehle, aur ek hi din ke andar sabse bada `_id` pehle.
- `closedOn` ek date hai jisme sirf din hai. Ek din me 40 tak jobs band hote hain. Job numbers dinon ke hisaab se nahi chalte.
- `next` tumhara banaya text hai. Caller use waise hi `after` me bhejta hai. **Aakhri** page par wo `null` hai, chahe page poora bhara ho.
- Jo text cursor hai hi nahi, jaise `hello`, uske liye `null` lautao: server `400` deta hai.
- Pages palatte waqt koi job **naye** din par band ho, to aage ke pages par koi job na dohraye, na chhupe.
- Ek bhi job na ho: `{"jobs": [], "next": null}`.

Documents `closed` me hain, `{closedOn: -1, _id: -1}` par index ke saath.

`GET /walk` saare pages palatta hai, aur batata hai ki kya dikha. Wo har dasve page aur aakhri page ko naapta hai:

| `/walk` me | Matlab | Kya chahiye |
|---|---|---|
| `missed`, `twice` | jo jobs kabhi nahi dikhe, jo dobara dikhe | 0 |
| `mostKeys` | sabse mehnge page ke liye index ki kitni keys padhi | zyada se zyada 100 |
| `mostLooked` | sabse mehnge page ke liye kitne documents dekhe | zyada se zyada 100 |
