## Idea

Jab hum kisi doosri service ko call karte hain, to chaar baatein ho sakti hain: achha jawab, kharab jawab, "nahi hai", ya bilkul chuppi. Hamare caller ko inka fark dikhna chahiye. Isliye jo hua use hum **apne status me badalte hain**, aur bina had ke kabhi intezaar nahi karte.

- `502 Bad Gateway`: humne poocha, aur jo aaya wo kaam ka nahi.
- `504 Gateway Timeout`: humne poocha, aur waqt par kuch kaam ka nahi aaya.

Dono me se koi bhi `500` nahi hai, jiska matlab hai ki hamara apna code toota.

## Ek-ek kadam

**1. Poori call par had.** `fetch` ki apni koi chhoti had nahi hoti. Use ek signal do:

```js
const answer = await fetch(url, { headers, signal: AbortSignal.timeout(limit) });
```

`fetch` tab poora ho jaata hai jab **headers** aa jaate hain. Body baad me aati hai, `answer.json()` me. Wahi signal us hisse par bhi nazar rakhta hai, isliye dono lines ek hi `try` me rakho.

**2. Error kaunsa tha?** Waqt khatam hone par error ka naam `TimeoutError` hota hai. Tooti line, ya aisi body jo JSON nahi, doosra error deti hai, aur wo `502` hai.

**3. 200 par aankh band karke bharosa mat karo.** Fields use karne se pehle dekh lo. Warna HTML ka page ya gayab `lat` seedha hamare callers tak pahunch jaayega.

**4. Number path ka ek hi hissa hai.** Express `:no` ko pehle hi decode kar chuka hai. `encodeURIComponent` use wapas surakshit banata hai; iske bina `1807?x` bus 1807 pooch leta hai.

**5. Apne shabd.** Doosron ke error text unke liye hain, aur unme key ho sakti hai. Hum log me bus aur status likhte hain, unka likha kuch nahi.

## Aam galtiyan

- **Koi had nahi.** Ek company dheemi hui, aur hamare saare callers uske saath atak gaye.
- **`fetch` ke turant baad timer hata dena.** Sab sahi lagta hai, jab tak headers jaldi aayein aur body nahi.
- **Unka status aage bhej dena.** Unka `500` hamara ban jaata hai, aur hum galti galat jagah dhoondhte hain.
- **Unka text aage bhejna**, ya log karna. Yahan key bhi uske saath bahar chali jaati hai.

Kaam par fields ki ye jaanch aksar `zod` se hoti hai.

## Poora solution

[[code-tabs]]
