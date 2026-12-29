Exam cell ki print queue. Log job laate hain, printer kaam maangte hain. Yahan printer ko worker kehte hain.

Server aur database likhe hue hain. **Aap sirf `{{main}}` badalte ho, aur kuch nahi.** Table aap khud banate ho.

## Ise kya karna hai

| Request | Sahi jawab | Galat ho to |
|---|---|---|
| `POST /jobs`, `what`, `priority` ke saath, aur shayad `after` | `201`, `job` (uski id, ek number) | |
| `POST /take`, `worker` ke saath | `200`, `job`, `what`, `try`, `until`. Kaam na ho: `204` | |
| `POST /jobs/:id/done`, `worker` ke saath | `200`, `job`, `state`: `"done"` | `404` `no_such_job`, `409` `not_yours` |
| `POST /jobs/:id/failed`, `worker` ke saath | `200`, `job`, `state`: `"waiting"` ya `"dead"` | wahi dono |
| `GET /jobs/:id` | `200`, `job`, `what`, `priority`, `state`, `tries` | `404` `no_such_job` |
| `GET /dead` | `200`, `jobs`: id ki list | |

`state` `"waiting"`, `"taken"`, `"done"` ya `"dead"` hai. `tries` batata hai job kitni baar li gayi, aur `try` wahi number hai, is baar ko milakar.

## Niyam

1. Agli job wo hai jiski `priority` sabse badi hai. Barabar ho to wo jo pehle jodi gayi, tab bhi jab wo pehle fail ho chuki ho.
2. `after` wali job abhi se `after` millisecond baad li jaa sakti hai, usse pehle nahi.
3. Jo job leta hai uske paas wo 30 second rehti hai: `until` abhi se 30,000 millisecond aage hai. Theek `until` par wo uski nahi rahi, aur doosra worker use turant le sakta hai.
4. `done` aur `failed` sirf us worker ke ginte hain jiske paas us pal job hai. Baaki sab `not_yours` sunte hain, aur kuch nahi badalta.
5. Pehli koshish fail hone par job 10 second rukti hai, doosri par 20, phir 40, phir 80.
6. Ek job zyada se zyada 5 baar li jaati hai. Paanchvi koshish fail ho, ya uske 30 second poore ho jaayein, to job dead hai: phir kisi ko nahi milti.
7. Dead list us kram me hai jisme job dead hui, aur ek hi samay ho to id se.
8. Ek job kabhi do worker ke paas nahi hoti, tab bhi jab bahut se ek hi pal me maangein.
9. Restart ke baad sab pehle jaisa hai: job, koshish, rukne ka samay, aur kiske paas kya kab tak hai.

## Aapko kya mila hai

| Naam | Kya karta hai |
|---|---|
| `{{now}}` | Samay, milliseconds me. Ye ghadi ruki rehti hai, restart par bhi, jab tak checks use `POST /clock` se aage na badhayein |
| `{{run}}` | Likhne wala ek statement chalata hai, aur batata hai kitni row badli |
| `{{all}}` | `SELECT` ki row deta hai, ya `RETURNING` wale likhne ke statement ki |

Database SQLite hai. Har statement samay leta hai, aur do ke beech doosri requests chalti hain.
