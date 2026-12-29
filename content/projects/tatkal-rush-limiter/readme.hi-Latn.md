Das baje tatkal window khulti hai aur sab ek saath dabate hain. Ye service booking site ke aage khadi hai aur har user ko uska hissa deti hai.

Server likha hua hai. Har request par wo `{{main}}` ko bulata hai. **Aap sirf `{{main}}` badalte ho, aur kuch nahi.**

## Ise kya karna hai

| Request | Jaane diya | Lauta diya |
|---|---|---|
| `POST /book`, `user` ke saath | `200`, `left`: user ke paas abhi aur kitni koshish hain | `429`, `error`: `"too_many"`, aur `wait` |
| `POST /search`, `user` ke saath | `200`, `left`: balti me kitne token bache | `429`, `error`: `"too_many"`, aur `wait` |

Aapka code `left` lautata hai, ya `wait`. Baaki server khud banata hai, `retry-after` header bhi.

`wait` second me hai, poora number, upar ki taraf round kiya hua. Jo user utna ruke aur beech me kuch na kare, wo andar jaata hai.

## Niyam

1. **Booking.** User ko kisi bhi `ms` millisecond me `max` koshish milti hain. Koshish theek `ms` purani hote hi ginti se hat jaati hai. Aam yaatri ke liye ye 60 second me 3 koshish hai.
2. **Search.** User ke paas `size` token ki ek balti hai, shuru me bhari hui. Ek search ek token leti hai. Har `everyMs` millisecond me ek token laut aata hai, us waqt se ginkar jab balti bhari nahi rahi, aur balti me `size` se zyada kabhi nahi hota. Aam yaatri ke liye ye 5 token hain, aur har 2 second me ek aur.
3. Jo request lautayi gayi uska kuch nahi lagta: wo koshish nahi hai, aur token nahi leti.
4. Har user ki ginti apni hai, aur booking aur search ki alag.
5. Sabka niyam ek jaisa nahi: travel agent ka alag hai. Har request par poochho.
6. Ye sab tab bhi sahi rahe jab bahut si request ek hi pal me aayein.

## Aapko kya mila hai

| Call | Kya karta hai |
|---|---|
| `{{now}}` | Samay, milliseconds me. Ye ghadi ruki rehti hai jab tak checks use `POST /clock` se aage na badhayein, isliye aapke wait theek-theek hote hain |
| `{{rule}}` | User ka niyam: `book` me `max` aur `ms`, `search` me `size` aur `everyMs` |

Niyam doosre office se aata hai aur thoda samay leta hai. Jab tak aapka code uska intezaar karta hai, doosri requests chalti rehti hain. Restart ke baad kuch bhi rehna zaroori nahi.
