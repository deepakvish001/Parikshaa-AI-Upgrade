Race ke din Nadipur Today ke reporters har kuch minute me ghat se ek line bhejte hain. Readers peeche subah tak jaate hain, aur upar nayi lines aati rehti hain.

**`/wire` page banao, `components/live-wire.tsx` aur `app/wire/page.tsx` me.** Abhi wo paanch reports dikhata hai.

| Request | Jawab |
|---|---|
| `GET /api/wire?before=r13` | `r13` ke theek neeche ki reports |
| `GET /api/wire?after=r17` | `r17` ke theek upar ki reports |
| `GET /api/wire?skip=5` | chhathi se aage ki reports |

Har jawab `{"items": […], "more": true}` hai: zyada se zyada paanch reports, sabse nayi pehle. `more`: us taraf aur hain. `lib/wire-bell.ts` ka `watchWire()` browser ko batata hai ki kisi report se nayi kitni hain. Har report `ReportLine` (ek `<li>`) se draw karo.

**Page kya karta hai**

- **Shuruaat.** Server ke HTML me sabse nayi paanch reports hain, wire jaisa us pal hai.
- **Older reports** list ke neeche ek button hai. Wo agli paanch jodta hai. Load ke waqt button apni jagah aur naam rakhta hai. Tab phir dabane par doosri request nahi jaati.
- **End.** Aakhri report page par aate hi button ki jagah `That is the whole wire` aa jaata hai.
- **Load fail hota hai** jab wire room status 503 deta hai. Tab `role="alert"` wale element me `Could not load older reports` aata hai, list rehti hai, aur **Older reports** ki jagah **Try again** button hota hai. Wo wahi paanch laata hai, aur alert chala jaata hai.
- **Nayi reports** list ko nahi hilaati. `role="status"` wala element shuru se page par hai aur khaali hai. Wo `1 new report` ya `3 new reports` kehta hai. **Show new reports** button bas tabhi hota hai. Wo sabko upar rakhta hai, baarah ko bhi. Phir status khaali ho jaata hai.
- **Dono sire ek saath chalte hain.** Purani ke load ke waqt bhi nayi aati aur dikhti hain.

Koi report page par do baar nahi hai, aur pehli se aakhri ke beech koi chhooti nahi hai.

**Try karne ke liye:** `POST /api/wire` me `{"time": "12:10", "ward": "Ghat", "text": "Tekdi wins"}` bhejo, ek report jud jaati hai. `POST /api/wire/room` me `{"fail": 1}` se purani reports ka agla load fail hota hai. `{"hold": true}` se aise loads `{"hold": false}` tak rukte hain. `{"reset": true}` se subah wali wire wapas aati hai. `GET /api/wire/room` batata hai ki purani reports kitni baar maangi gayin. Bell aur nayi reports kabhi fail nahi hoti.

Example: reader `/wire` kholta hai, phir do reports aati hain. **Older reports** ab bhi reader ki apni list ki chhathi se dasvi report laata hai, aur status ab bhi `2 new reports` kehta hai.
