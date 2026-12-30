Ek hostel ka app student ko message bhejta hai. Jo urgent hai wo turant jaata hai. Baaki din ke ek digest ka intezaar karta hai.

Server likha hua hai. Har request par wo `{{main}}` ko bulata hai, aur `tick` ko tab jab server shuru ho chuka ho aur har baar jab ghadi aage badhe. **Aap sirf `{{main}}` badalte ho, aur kuch nahi.**

## Ise kya karna hai

| Request | Jawab, hamesha `200` |
|---|---|
| `PUT /people/:name`, `hour`, `quiet`, `off` ke saath | `person` aur wahi teeno |
| `POST /events`, `id`, `person`, `kind`, `text`, `urgent` ke saath | `state`: `"sent"`, `"waiting"`, `"off"` ya `"seen"` |

`GET /sent/:name` likha hua hai: `sent` wo message hain jo us insaan tak pahunche, har ek lines ki ek list.

## Niyam

1. `hour` 0 se 23 hai. `quiet` ya to `null` hai, ya `from` aur `to`, do alag ghante. `off` kinds ki list hai. Jisne kuch nahi chuna uska `hour` 20 hai, quiet ghante nahi, aur kuch off nahi. Saare ghante India ke hain: UTC aur 5 ghante 30 minute.
2. Urgent event turant jaata hai, akela, ek line me: uska `text`.
3. Baaki har event agli baar `hour` baje ka intezaar karta hai. Jo theek usi pal aaye wo agle din tak rukta hai. Jo ek hi pal ka intezaar kar rahe hain wo ek message hain, ghadi kitni bhi aage koode.
4. Digest me har `kind` ki ek line hai, us order me jisme kinds pehli baar aaye: ek event ho to uska `text`, warna `"parcel: 5 new"`.
5. Quiet ghanton me kuch nahi jaata. `from` quiet hai, `to` nahi, aur `from` 22 se 6 aadhi raat ke paar jaata hai. Jo tab jaana tha wo `to` par jaata hai.
6. Jo kind `off` hai uska event rakha nahi jaata, urgent ho ya na ho: `"off"`.
7. Nayi pasand us par bhi lagti hai jo abhi ruka hai, jaise wo isi pal aaya ho. Jo kind off kiya wo ab nahi jaata.
8. Jo `id` aap le chuke ho wo `"seen"` hai, baaki kuch bhi ho, ek hi pal me aaye tab bhi.
9. Jo message nahi pahuncha wo `"waiting"` hai. Har `tick` par use phir bhejo jab tak pahunch na jaaye. Wo doosron ko nahi rokta.
10. Har message phone tak theek ek baar pahunchta hai, restart ke baad bhi.

## Aapko kya mila hai

| Call | Kya karta hai |
|---|---|
| `{{now}}` | Samay, milliseconds me. Ruka rehta hai jab tak checks use na badhayein |
| `{{send}}` | Message pahunchata hai. Thoda samay leta hai, aur throw kar sakta hai: ya message pahuncha nahi, ya pahuncha aur jawab kho gaya. Jo `key` pahunch chuki wo dobara nahi pahunchti |
| `{{run}}`, `{{all}}` | Likhne wala ek statement, ek query. File restart ke baad bhi rehti hai |
| `{{whole}}` | Uske andar ka sab likha jaata hai, ya kuch nahi |
