Mithai ki dukaan ka server. Delivery partner use batata hai ki parcel ka kya hua, aur wo customer ko SMS se batata hai.

Code `{{main}}` me hai. **Aap sirf `{{main}}` badalte ho, aur kuch nahi.** Saare bug wahin hain.

## Log kya kehte hain

1. Maalik: "Maine wo address ek test tool se khola. Mere paas koi key nahi. Ab A101 delivered dikhata hai, aur dabba yahin meri mez par hai."
2. Partner: "Hamare paanch me se ek message mana ho kar wapas aata hai, jabki signature sahi hai. Aur jab se kuch riders ke paas nayi key hai, unka ek bhi andar nahi jaata."
3. Ek customer: "Dabba mujhe Sunday ko mil gaya. SMS kehta hai ki Wednesday ko wo phir se uthaya gaya."
4. Ek aur: "Ek hi second me do SMS, ek dabbe ke liye."
5. Security tester: "Beech se kata hua signature sahi maan liya gaya. Aur jab aap message mana karte ho, to aapka jawab bahut zyada bata deta hai."

## Ise kya karna hai

| Request | Sahi jawab | Galat ho to |
|---|---|---|
| `POST /hooks` | `200`, `seen`: pehli baar `false`, jo message pehle se hai uske liye `true` | `401` `not_accepted`, `400` `bad_message`, `404` `no_such_order` |
| `GET /orders/:id` | `200`, `order`, `state` | `404` `no_such_order` |
| `GET /sms` | `200`, jo bhi bheje gaye unki list | |

Message ki body JSON hai: `id`, `order`, `state`, aur kabhi kuch aur bhi. Partner uske saath do header bhejta hai:

| Header | |
|---|---|
| `x-time` | Kab bheja gaya, milliseconds me |
| `x-signature` | HMAC-SHA256, chhote hex akshar me: `x-time` ka text, ek dot, aur body **byte ke byte** jaisi bheji gayi |

## Niyam

1. Message tabhi maana jaata hai jab dono header hon aur poora signature kisi aisi key se sahi ho jo abhi chalti hai.
2. Kai key ho sakti hain, aur har ek utni hi achhi hai jitni doosri. `until` wali key us samay se pehle chalti hai, aur us samay se nahi.
3. `x-time` hamari ghadi se 5 minute door ho sakta hai, dono taraf, usse zyada nahi.
4. Jis `id` ka message pehle se hai wo kuch nahi badalta aur SMS nahi bhejta, tab bhi jab copy ek hi pal me aayein. Jawab na sunai de to partner wahi message dohrata hai, usi `id` ke saath.
5. Jo message maana nahi gaya wo kuch nahi chhodta. Jawab hamesha ek hi hai: `401` aur `error`: `"not_accepted"`, aur koi field nahi, wajah kuch bhi ho.
6. Wajah hamare log me jaati hai, ek line me jisme `refused` shabd ho. Key ya sahi signature log me kabhi nahi hota.
7. Jo message maana gaya par JSON nahi, wo `bad_message` hai.

Restart ke baad kuch bachna zaroori nahi.

## Aapko kya mila hai

| Call | Kya karta hai |
|---|---|
| `{{keys}}` | Keys, har ek me `secret` aur `until` |
| `{{sms}}` | SMS bhejta hai. Thoda samay leta hai, aur wapas nahi bulaya ja sakta |
| `{{now}}` | Samay milliseconds me. Checks ise `POST /clock` se badhate hain |
