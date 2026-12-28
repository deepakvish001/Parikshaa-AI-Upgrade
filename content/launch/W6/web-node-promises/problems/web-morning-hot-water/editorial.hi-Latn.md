## Idea

"Sabse pehla" me do sawaal chhupe hain. Jo pehle **khatam** ho, ya jo pehle **safal** ho? Geyser C sabse pehle khatam hota hai, kyunki wo kharab ho jaata hai. Tumhe B chahiye.

| Tool | Value kab deta hai | Reject kab hota hai |
|---|---|---|
| `Promise.all` | sab safal ho gaye: ek list | pehle ke reject hote hi |
| `Promise.allSettled` | sab khatam ho gaye: objects ki list | kabhi nahi |
| `Promise.race` | jo pehle khatam hua wo safal tha | jo pehle khatam hua wo reject hua |
| `Promise.any` | pehla safal hote hi | sab reject ho gaye: ek `AggregateError` |

Chaaron me se koi bhi kisi kaam ko rokta nahi. Baaki promises chalte rehte hain, aur gas jalti rehti hai. Kaam rokne ke liye signal chahiye.

## Ek-ek kadam

**1. Sabke liye ek controller.** `controller` tumhare paas rehta hai, har geyser ko uska `signal` milta hai. `controller.abort()` `abort` event bhejta hai, aur `geyser.js` use `addEventListener` se sunta hai, apna timer clear karta hai aur reject karta hai. Signal sirf ek request hai: wo isliye kaam karta hai ki doosri taraf koi sun raha hai.

**2. Limit bhi wahi signal use karti hai.** `setTimeout` `ms` ke baad `abort()` chalata hai. Saare geysers off hote hain, to saare promises reject hote hain, aur `Promise.any` bhi.

**3. Do wajah, ek `catch`.** `Promise.any` tab bhi reject hota hai jab sab kharab hon, aur tab bhi jab samay poora ho jaaye. `signal.aborted` batata hai ki kaun si baat thi.

**4. `finally` safai karta hai.** Wo bahar jaane ke har raaste par chalta hai: timer clear karo, jo abhi on hai use bujha do. Jo geyser khatam ho chuka hai us par `abort()` kuch nahi karta.

## Aam galtiyan

- **`Promise.any` ki jagah `Promise.race`.** Ek geyser kharab, aur garam paani gayab.
- **Limit jo sirf reject karti hai.** Caller ko error mil jaata hai, par geysers jalte rehte hain.
- **`AggregateError` ko "sab kharab" samajhna.** Limit ke baad bhi wahi milta hai.

## Kaam par

`fetch(url, { signal })` bhi yahi signal leta hai. Sirf limit chahiye to chhota tareeka hai, `AbortSignal.timeout(ms)`. Tumhare caller ke paas bhi signal ho to dono jodo: `AbortSignal.any([callerSignal, AbortSignal.timeout(ms)])` kisi ek ke abort hote hi abort ho jaata hai. Koi visitor page band kar de, to server wo kaam rok sakta hai jise ab koi nahi padhega.

## Poora solution

[[code-tabs]]
