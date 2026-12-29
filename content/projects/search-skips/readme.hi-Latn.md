Purani kitaabon ki ek dukaan ki search. Jo kitaabein milti hain wo page-dar-page aati hain.

Bug `{{main}}` me hain. **Aap sirf `{{main}}` badalte ho, aur kuch nahi.**

## Log kya kehte hain

1. "Maine Sharma dhoondha, ek page par 3 kitaab, aur har page padha. Sabse mehngi kitaab kisi par nahi hai, aur wo aapki shelf par rakhi hai."
2. "Question papers sab 60 ke hain. 2023 pehle page par bhi dikha aur doosre par bhi, aur 2025 kabhi nahi dikha."
3. "Likha hai ki 3 page hain. Teesra khaali hai." Aur: "4 kitaabein dikhti hain, aur upar likha hai: 1 mili."
4. "Mera phone pehla akshar bada likhta hai aur ant me ek space laga deta hai. Tab kuch nahi milta."
5. "100% marks wali kitaab ke liye maine `%` likha, aur poori dukaan mil gayi."

## Ise kya karna hai

| Request | Sahi jawab |
|---|---|
| `GET /books?q=physics&page=2&size=3` | `200`, saath me `page`, `pages`, `total`, `books` |
| `POST /books`, `title`, `writer`, `price` ke saath | `201`, `id`. Ye server khud karta hai |

`q` na ho to wo khaali text hai, `page` na ho to 1, `size` na ho to 10. `page` ya `size` 1 se shuru hone wala poora number na ho, ya `size` 50 se zyada ho, to server khud `400` aur `bad_page` deta hai.

`books` me har ek ke paas `id`, `title`, `writer`, `price` hai, poore rupaye me.

## Niyam

1. Kitaab tab milti hai jab text uske title me ya uske writer me kahin bhi ho.
2. Bade aur chhote akshar ek hi hain. Text ke aage aur peeche ke space nahi gine jaate, aur do shabdon ke beech ke kai space ek hi hain.
3. Har nishaan ka matlab wo khud hai: `%`, `_` aur `\` ka bhi.
4. Khaali text se har kitaab milti hai.
5. Sabse sasti kitaab pehle. Ek hi daam wali kitaabein apni `id` ke kram me, sabse chhoti pehle.
6. Page 1 par pehli `size` kitaabein, page 2 par agli `size`, aur aise hi aage. Koi kitaab chhoot-ti nahi, aur koi do baar nahi aati.
7. `total` matlab kitni kitaabein mili, saare page milakar. `pages` matlab kitne page par koi kitaab hai: kuch na mile to 0.
8. Aakhri ke baad wala page `200` hai, khaali list ke saath. `total` aur `pages` tab bhi sahi rehte hain.

## Aapko kya mila hai

| Call | Kya karta hai |
|---|---|
| `{{all}}` | Ek query chalata hai, har value ke liye ek `?`, aur uski rows lautata hai |

Table `books` hai, upar wale chaar column ke saath. Ye ek SQLite database hai jisme LIKE bade aur chhote akshar me farak karta hai. Do request ke beech use saaf-suthra kiya ja sakta hai, aur tab wo apni rows doosre kram me padhta hai.
