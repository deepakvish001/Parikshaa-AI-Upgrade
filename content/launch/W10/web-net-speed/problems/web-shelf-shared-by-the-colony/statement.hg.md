Ek colony ki ek hi akhbaar ki shelf hai. Jise page chahiye wo pehle wahan dekhta hai; zaroorat ho tabhi **origin**, yaani press, se poocha jaata hai. Saajhe web caches aise hi chalte hain. Asli caches ke kai rules hum chhod rahe hain, aur har lifetime seedhe seconds mein dete hain.

**Class `Shelf` likho.** `new Shelf(askOrigin)` khaali shuru hota hai.

**`askOrigin(url, headers, tag)`** abhi origin se poochta hai. `tag` us stored answer ka tag hai jise check karana hai, ya `null`. Reply mein `status`, `tag`, `life`, `swr`, `vary` hain:

- `200`: poora answer. Uska `tag` is version ka naam hai.
- `304`: `tag` wala jo tumhare paas hai wo abhi bhi sahi hai. Page nahi bheja jaata.

**`get(time, url, headers)`** second `time` par ek reader ki request hai. `headers` header names se values ka object hai.

`vary` header names ka array hai. Stored answer request se **match** karta hai jab URL wahi ho aur uske `vary` ke har header ki value is request mein wahi ho jo us request mein thi jiske liye wo store hua; missing sirf missing se match karta hai. Isliye ek URL ke kai stored answers ho sakte hain. Jab `vary` `["*"]` ho, kuch kabhi match nahi karta: aisa answer store mat karo.

`age` maane match karne wale answer ko store ya aakhri baar renew hue kitne seconds hue. Ek word aur wo tag return karo jo reader ko dete ho, jaise `hit v1`:

1. `age < life`: stored answer do, mat poocho. Word `hit`.
2. Warna, `age < life + swr`: **purana** answer turant do, word `stale`, aur usi second uske tag ke saath origin se poocho, baad ke readers ke liye.
3. Warna uske tag ke saath poocho. Reply `304`: word `304`, wahi tag. Reply `200`: word `miss`, naya tag.
4. Koi match nahi: `null` ke saath poocho. Word `miss`.

Ek `get` mein zyada se zyada ek baar poocho. `200` store hota hai aur match karne wale answer ki jagah leta hai. `304` use renew karta hai: tag wahi rehta hai, `life` aur `swr` reply se aate hain, aur age phir 0 se shuru hoti hai.

**`sent(url, status)`** tab call hota hai jab kisi reader ke `PUT`, `POST` ya `DELETE` ko `url` par origin se ye status mila. 200 se 399 ho to theek isi URL ke **saare** stored answers phenk do; warna kuch mat badlo.
