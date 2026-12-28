## Pehle kya dikha

Sunanda teen baatein batati hain, aur har ek kisi bhi andaaze se zyada kaam ki hai: ye Thursday se shuru hua, har start ke baad sahi hota hai, aur phir badal jaata hai jabki unhone kuch dabaya nahi. Matlab program ki **memory** me kuch bigadta hai, aur wo kisi aur ki request se.

Pehle maine khud karke dekha. Queue, sahi. Naya token, phir queue, sahi. Phir kitchen ka page khola, aur wapas aaya:

```
GET /api/sittings/sunday-noon/sheet
GET /api/sittings/sunday-noon/queue   tokens 3, 5, 1, 4, 2, 6
```

Jo request sheet ko sirf *padhti* hai, usne queue badal di.

## Phir kya poocha

3, 5, 1, 4, 2, 6 kaun sa order hai? Log ginno: 22, 9, 4, 3, 2, 2. Ye cook ka order hai. Ab diff jaldi padha jaata hai. Usme chhe tukde hain, aur jis par sabse zyada shak hota hai wo kahin nahi le jaata: `queueOf` Thursday ko naya likha gaya, aur shikayat bhi queue ki hai. Par do filter wahi dete hain jo purana loop deta tha. Asli tukda `kitchen.js` me hai:

```diff
-    .map((booking) => ({ token: booking.token, ... }))
-    .sort((a, b) => b.people - a.people);
+    .sort((a, b) => b.people - a.people)
+    .map(({ token, name, people }) => ({ token, name, people }));
```

## Galti kahan thi

Do lines ne jagah badli. Sheet waisi hi aati hai, isliye Prakash ko kuch nahi dikha. Par `sort` **usi list me** kaam karta hai: jis list par bulao, uske items hila deta hai. Pehle wo `map` ki abhi banayi nayi list thi. Ab wo `sitting.bookings` hai, jo ek hi list hai, aur queue usi par chalti hai.

## Repair

Pehle nayi list banao, phir use sort karo. `toSorted`, ya `[...sitting.bookings].sort(…)`, bhi yahi karte hain.

## Chhote repair kaafi kyun nahi

- **Thursday ka sab hata dena** baari wapas laata hai aur groups ki limit kho deta hai, jo trust ko chahiye.
- **Wapas jaakar limit haath se likhna** ek naya badlaav hai, nayi galtiyon ke saath: `>` ki jagah `>=`, aur 25 logon ka group ghar bhej diya jaata hai.
- **`queueOf` me list sort karna** screen ko sahi kar deta hai, par `callNext` phir bhi Alandi walon se shuru karta hai.
- **`sort` hata dena** darwaza theek karta hai aur kitchen bigaad deta hai.

## Agli baar jaldi kaise dikhe

"Restart ke baad sahi" ka matlab hai memory. Phir poocho kaun si request usme likhti hai, khaaskar wo jise likhna nahi chahiye: har page ek baar kholo, aur pehle page ko pehle aur baad me milao. Aur diff padhte waqt har hili hui line par sirf "kya wahi nikalta hai?" nahi, ye bhi poocho: "ab ye kis cheez par kaam kar rahi hai?"

## Poora solution

[[code-tabs]]
