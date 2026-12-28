## Idea

Do sawaal ek jaise lagte hain, par dono ki "na" se alag kaam hota hai. Isliye har check se poocho: **ye fail hoga to kya hoga, aur kya usse madad milegi?**

- `/health` fail: copy naye sire se start hoti hai. Ye tab kaam aata hai jab program khud atak gaya ho. Database gaya ho to isse kuch nahi hota. Bas teen achhe program phenk diye jaate hain.
- `/ready` fail: copy ko abhi kaam nahi milta. Database gaya ho to bilkul yahi chahiye.

Isliye database ki jagah sirf `/ready` me hai.

## Ek-ek kadam

**1. Health kisi se nahi poochta.** Jawab aana hi saboot hai: jo program mar gaya ya atak gaya, wo jawab bhej hi nahi sakta.

```js
app.get("/health", (req, res) => {
  res.json({ status: "ok" });
});
```

**2. Ready har baar poochta hai.** Database jawab na de to `ping()` reject hota hai, isliye `try` aur `catch` hi do jawab hain. Status body se zyada zaroori hai, kyunki zyadatar gateway aur kuch padhte hi nahi: **503** ka matlab "abhi nahi, phir poochna".

**3. Pehle suno.** Starter me file ke upar `await database.connect()` tha. Database na ho to Node `app.listen` tak pahunchta hi nahi tha. `/health` ka jawab koi nahi deta tha, isliye copy naye sire se start hoti thi aur usi line par atak jaati thi. `connect()` ko bina `await` ke call karo, aur server turant zinda hai. Wo sach batata hai ki abhi taiyar nahi hai.

**4. Kam bolo.** Ye address aksar sabke liye khule hote hain. Error ke text me password tha. `{"ready": false}` bhejo, aur kuch nahi.

## Aam galtiyan

- **Flag jo ek hi baar set hota hai.** `connect()` ke baad `ready = true` tab tak sahi hai jab tak database chala na jaaye. Uske baad gateway wahi kaam bhejta rehta hai jo fail hona hi hai.
- **Status 200 ke saath `{"ready": false}`.** Insaan "na" padhta hai, gateway "haan".
- **`/ready` me zyada poochna.** SMS service gayi hai par parcels phir bhi sort ho sakte hain, to copy taiyar hai.

Kaam par `ping` ko ek time limit bhi milti hai, kyunki database mana karne ki jagah chup bhi reh sakta hai.

## Poora solution

[[code-tabs]]
