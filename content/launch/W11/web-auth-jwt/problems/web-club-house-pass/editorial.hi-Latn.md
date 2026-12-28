## Idea

Session me server ke paas list hoti hai aur browser ke paas ek number. Signed pass me koi list nahi hoti: pass khud batata hai ki wo kiska hai, aur uska teesra part, yaani **signature**, saboot hai ki use office ne likha.

Signature pehle do parts aur ek secret se banta hai. Payload ka ek letter bhi badlo to signature match nahi karega. Match karne wala banane ke liye secret chahiye, aur wo server se bahar kabhi nahi jaata.

## Ek-ek kadam

**1. Pass banao.** Andar kya jaayega, uska naam lekar chuno:

```js
jwt.sign({ sub: member.id, name: member.name }, secret, { algorithm: "HS256" });
```

`sub` matlab subject: pass kiske baare me hai. Pass ko har koi padh sakta hai, isliye phone number bahar rehta hai.

**2. Header se nikaalo.** `Authorization: Bearer <pass>` me do words hain. Pehla batata hai ki aage kis tarah ka saboot hai, aur HTTP ke rules me uske letters bade ya chhote ho sakte hain. Doosra word matlab doosri tarah ka saboot, isliye hum use mana karte hain.

**3. Faisla `verify` ko karne do.** Wo signature phir se nikaalta hai aur compare karta hai. Kuch galat ho to wo error **throw** karta hai, isliye wo `try` me hai. Kaunsa algorithm chahiye, wo bhi khud likho: pass ke header me likha hota hai ki wo kaise sign hua, aur wo header kisi anjaan ne likha ho sakta hai.

**4. Mana ek hi tarah se karo.** Pass na ho, toota ho ya jhootha ho, jawab wahi `401` hai. `WWW-Authenticate: Bearer` imaandaar program ko batata hai ki use kya bhejna chahiye.

## Chor kya try karega

- **`sub` badlega** aur purana signature rehne dega. `decode` maan leta; `verify` nahi maanta.
- **Apne secret se sign karega**, ya signature chhod hi dega.
- **Asli pass copy karega.** Iske saamne signature kaam nahi aata. Hamare pass ka abhi koi end nahi hai, isliye copy kiya hua pass club hamesha kholta rahega. Agla problem use end deta hai.

## Aam galtiyan

- **`verify` ki jagah `decode`.** Aapke apne tests me sab chalta hai, aur har koi andar aa jaata hai.
- **Secret code me likhna.** Wo repository me pada rehta hai, koi bhi copy kar le. Asli secret me kam se kam 32 random bytes hote hain aur wo server ki settings se aata hai.
- **Pass me `{ ...member }`.** Agle saal joda gaya field bhi saath me bahar chala jaayega.

Kaam par log aksar yahi package use karte hain, ya `jose`.

## Poora solution

[[code-tabs]]
