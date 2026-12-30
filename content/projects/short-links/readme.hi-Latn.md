College ke notice board ke liye chhote link. Koi lamba address laata hai, poster ke liye ek chhota code paata hai, aur event khatam hone par code kaam karna band kar deta hai.

Server likha hua hai. Har request par wo `{{main}}` ko bulata hai. **Aap sirf `{{main}}` badalte ho, aur kuch nahi.**

## Ise kya karna hai

| Request | Sahi jawab | Galat ho to |
|---|---|---|
| `POST /links`, `owner`, `url`, `days` ke saath, aur shayad `code` | Naye link par `201`, pehle se maujood par `200`: `code`, `url`, `ends` | `400` `bad_code`, `409` `code_taken` |
| `GET /go/:code` | `302`, header `location`: lamba address | `404` `no_such_link`, `410` `link_ended` |
| `GET /links/:code` | `200`, `code`, `url`, `owner`, `visits`, `ends`, `live` | `404` `no_such_link` |

Aapka code jo lautata hai, usse status aur header server banata hai. Uska dhaancha `{{main}}` ke comments me hai.

## Niyam

1. `ends` matlab banne ka samay aur `days` poore din, milliseconds me. Jab tak samay `ends` se chhota hai, link live hai. Theek `ends` par wo khatam hai.
2. Visit sirf wahi hai jisme kholne wala lambe address tak pahuncha. `GET /links/:code` kuch nahi ginta, aur khatam hone ke baad bhi jawab deta hai, `live` false ke saath.
3. `code` na diya ho to box ek nikaalta hai. Box bhool jaata hai ki usne kya de diya, isliye wo aisa code nikaal sakta hai jo kisi ke paas hai. Tab phir se nikaalo.
4. Jo `code` insaan khud chunta hai usme 3 se 20 nishaan hote hain: chhote akshar `a` se `z`, digits, aur `-`. Baaki sab `bad_code` hai. Jo pehle se use me hai wo `code_taken` hai.
5. Ek code hamesha ek hi link ka hai, link khatam hone ke baad bhi. Wo purane poster par chhapa hai.
6. Wahi `owner` wahi `url` maange aur uska link abhi live ho, to jawab wahi link hai, `200` ke saath, nayi request me `days` ya `code` kuch bhi ho. Isse pehle sirf `bad_code` aata hai.
7. Ye sab tab bhi sahi rahe jab bahut si request ek hi pal me aayein.

Request me dikhaye gaye fields hamesha hote hain, isliye gayab field ki jaanch nahi karni.

## Aapko kya mila hai

| Call | Kya karta hai |
|---|---|
| `{{now}}` | Samay, milliseconds me. Ye ghadi ruki rehti hai jab tak checks use `POST /clock` se aage na badhayein |
| `{{draw}}` | Box se ek chhota code. Isme thoda samay lagta hai, aur tab tak doosri requests chalti rehti hain |

Restart ke baad kuch bhi rehna zaroori nahi.
