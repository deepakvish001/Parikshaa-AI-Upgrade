## Idea

Ek partner ka program baaki sabka time na kha jaaye. Isliye hum ginte hain: **har caller ke liye, har minute me, itni requests**. Ye sabse seedha rate limit hai, ise *fixed window* kehte hain. Ek caller ke liye do cheezein chahiye: abhi kaun sa minute hai, aur usme kitni searches aayi.

## Ek-ek kadam

**1. Minute ko number do.** Time ko minute ki lambai se divide karo aur baaki chhod do. `10:00:00` se `10:00:59.999` tak har pal ka number ek hi aata hai:

```js
const minute = Math.floor(now() / MINUTE);
```

**2. Caller ko dhoondho.** Ek `Map` me `req.caller` ke naam par `{ minute, used }` rakha hai. Rakha hua minute abhi wala nahi hai, to purani ginti ka ab koi matlab nahi: 0 se shuru karo. Timer ki zaroorat nahi; jab koi poochta hai tabhi ginti theek ho jaati hai.

**3. 429 se mana karo.** Status `429 Too Many Requests` kehta hai "galat kuch nahi kiya, bas zyada kar diya". Ek jodne se pehle `used >= LIMIT` dekho, to paanchvi search nikal jaati hai aur chhathi nahi.

**4. Batao ki kab aana hai.** Agla minute `(minute + 1) * MINUTE` par shuru hota hai. Beech ka fark, seconds me, `Retry-After` me jaata hai. Upar round karo: aadha second bacha ho to neeche round karne par 0 banega, aur ek sharif program bhi jaldi laut aayega.

**5. Jagah.** Limit `who` ke baad aata hai, kyunki use caller pata hona chahiye, aur us kaam se pehle jise wo bachata hai.

## Ye kya nahi kar sakta

Fixed minute ka kinara kamzor hai. `10:00:59` par paanch searches aur `10:01:00` par paanch aur, dono allowed hain: **ek-do second me dugni**. Search ke liye ye chalta hai. Jahan nahi chalta, wahan saath-saath khisakne wala minute chahiye; wo agla problem hai.

Yahan ginti ek server ki memory me hai, isliye restart use bhula deta hai, aur do server alag-alag ginenge.

## Aam galtiyan

- **Sabke liye ek hi counter.** Tab shor karne wala store reception ko bhi bahar kar deta hai, wahi baat jo hume rokni thi.
- **Hamesha `Retry-After: 60`.** Partner zaroorat se zyada rukta hai.
- **Minute pehli search se shuru karna.** Ye bhi ek jaana-maana niyam hai, par yahan ka vaada wo nahi: partner ko doosra time bataya jaata hai.
- **Status `403`, ya `200` ke andar error.** `429` se hi program samajhta hai ki rukne se kaam ban jaayega.

Kaam par log aksar `express-rate-limit` package lete hain. Wo wahi karta hai jo aapne abhi banaya.

## Poora solution

[[code-tabs]]
