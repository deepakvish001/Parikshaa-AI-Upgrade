Memory ki list par chalne wala ek chhota SQL engine. Table `tables.json` me hain: `students`, `fees` aur `guests`, har column apne type ke saath.

Server likha hua hai. Wo query ka text `{{main}}` ko deta hai, aur jo laut kar aaye wo `{{runner}}` ko. **Aap `{{main}}` aur `{{runner}}` badalte ho, aur kuch nahi.**

## Ise kya karna hai

| Request | Sahi jawab | Galat query |
|---|---|---|
| `POST /query`, `sql` ke saath | `200`, `columns`: naam, `rows`: list ki list | `400`, `error`, `at`, `word` |

```
query  = SELECT ( * | item , item … ) FROM table
         [ WHERE cond ] [ GROUP BY column ]
         [ ORDER BY item [ ASC | DESC ] ] [ LIMIT number ]
item   = column | COUNT(*) | COUNT(column) | SUM(column)
cond   = both OR both …
both   = test AND test …
test   = column sign value | ( cond )
sign   = = | != | < | >
value  = number | 'text' | NULL
```

## Niyam

1. Keyword bade ya chhote letters me ho sakte hain. Wo kabhi naam nahi hote. Naam me letters, digits aur `_` hain, aur wo hu-ba-hu milne chahiye. Shabdon ke beech ke space aur nayi line se farak nahi padta.
2. Number `7`, `-300` ya `12.5` jaisa hai. Text me do quote ka matlab ek quote hai: `'D''Souza'`. `LIMIT` sirf digits leta hai.
3. NULL ke saath koi tulna sach nahi hoti, `!=` bhi nahi. Text ki tulna letter-letter unke code se hoti hai: `Z` `a` se pehle aata hai.
4. `ORDER BY` na ho to rows table ke order me rehti hain, aur group us order me jisme pehli baar aaye. Barabar wale bhi wahi order rakhte hain, `DESC` me bhi. NULL sabse chhota hai.
5. Jin rows ka group column NULL hai wo ek group hain. `COUNT(column)` aur `SUM` NULL ko chhod dete hain. Kuch na ho to `SUM` NULL hai.
6. `GROUP BY` ke bina function poori table ki ek row banata hai, tab bhi jab koi row na bache.
7. `columns` me function `COUNT(*)` ya `SUM(marks)` jaisa dikhta hai: bade letters, koi space nahi.

## Error

`at` wo jagah hai jahan shabd shuru hota hai, pehla letter 1 hai. `word` waisa hi hai jaisa type hua. Text ke ant par `word` `""` hai, aur `at` aakhri letter se ek aage.

| `error` | Kab |
|---|---|
| `unexpected` | Shabd grammar me nahi baithta |
| `open_text` | Text ka ant nahi hai. `word` uska pehla quote hai |
| `no_such_table`, `no_such_column` | Aisa koi naam nahi |
| `wrong_type` | Value ka type column ka nahi (NULL sab me chalta hai), ya text wale column ka `SUM` |
| `not_grouped` | `GROUP BY` ya function ke saath: `*`, ya aisa column jo group wala nahi |

Pehle grammar, phir table, phir baaki sab baayein se daayein. Sirf pehla error bolo.

## Aapko kya mila hai

Code me kahin bhi `{{fail}}` likho to `400` ban jaata hai.
