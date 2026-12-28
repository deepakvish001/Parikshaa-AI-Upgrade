Vadodara ke pickup counter par log slot me jagah hold karte hain, jaise `17:00`, phir use confirm karte hain. Counter sambhalne wale ki report:

> Friday ko 17:00 par ek jagah bachi thi. Harsh aur Kavita ne ek hi pal me button dabaya, aur dono ko haan mil gaya: do jagah, teen log. Aur Mrs Desai ne jagah lene ke paanch minute baad confirm kiya. Uske pandrah minute baad page par wo khaali dikhi, aur kisi aur ko de di gayi.

**Pehle report ko `pickups-test.js` me tests banao, phir `pickups.js` theek karo.** Rules:

| Request | Jawab |
|---|---|
| `POST /slots/:time/holds`, `{"name": "Harsh"}` ke saath | 201: `id`, `time`, `name`. Dono jagah li hui hon to 409 |
| `POST /slots/:time/holds/:id/confirm` | 200, aur jagah pakki. Hold khatam ho chuka ho to 410 |
| `GET /slots/:time` | 200: `time` aur `free`, yaani khaali jagahon ka number |

- Har slot me **2 jagah** hain. Bina confirm ka hold **10 minute** beetne par khatam; uski jagah phir khaali.
- **Ek hi pal me** aayi requests ke liye bhi ye sab sach hai: jagah khaali ho to kisi ko mana nahi hota.
- Waqt `Date.now()` se padha jaata hai, taaki test use set kar sake. `store.js` 10 ms baad jawab deta hai; use waisa hi rehna hai.

**Checks** tumhare tests ko tumhare code, purane code, ek aur sahi code aur ek-ek bug wali copies par chalate hain; aur humare tests ko tumhare code par. **Waada nahi:** aur fields, error ke shabd, do logon me pehla kaun.
