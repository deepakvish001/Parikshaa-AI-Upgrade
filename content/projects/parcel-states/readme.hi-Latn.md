Ek chhote courier ka tracking page. Haath wale scanner batate hain unhone kya dekha, aksar der se, aur parcel ka page uska raasta dikhata hai.

Server, state ki table aur scan ki kitaab likhi hui hai. **Aap sirf `{{main}}` badalte ho, aur kuch nahi.**

## Ise kya karna hai

| Request | Sahi jawab | Galat ho to |
|---|---|---|
| `POST /scans`, `scan`, `parcel`, `state`, `place`, `at` ke saath | `200`, `parcel`, `state`: is scan ko milakar parcel ka state | `400` `no_such_state` |
| `GET /parcels/:id` | `200`, `parcel`, `state`, `history`, `refused` | `404` `no_such_parcel` |

`scan` us scan ki id hai. `at` batata hai wo kab bana, hamesha aise likha: `"2026-07-20 09:05"`.

| State | Iske baad aa sakta hai |
|---|---|
| `booked`, sabse pehla | `picked_up`, `cancelled` |
| `picked_up` | `at_hub` |
| `at_hub` | `at_hub`, `out_for_delivery` |
| `out_for_delivery` | `delivered`, `not_home` |
| `not_home` | `out_for_delivery`, `returned` |
| `delivered` | `returned` |
| `returned`, `cancelled` | kuch nahi |

## Niyam

1. Parcel ka raasta uske scan ko `at` ke kram me leta hai, us kram me nahi jisme wo hamare paas aaye. Ek hi `at` wale do scan usi kram me rehte hain jisme aaye.
2. Raaste par har scan ko us state se tola jaata hai jisme parcel tab tak hai. Table ijaazat de to wo `history` me jaata hai, `state`, `place`, `at` ke saath, aur parcel naye state me hai.
3. Table ijaazat na de to wo `refused` me jaata hai, `scan`, `state`, `after` ke saath, jahan `after` wo state hai jisme parcel tha. Parcel usi state me rehta hai.
4. Raaste ke pehle scan se pehle state `{{nothing}}` hai, aur sirf `booked` aa sakta hai.
5. Der se aaya scan kisi mana hue ko sahi bana sakta hai, ya sahi ko galat. Page hamesha ab tak aaye saare scan ka raasta dikhata hai.
6. Wahi `scan` ek hi baar gina jaata hai, kitni bhi baar bheja jaaye, ek hi pal me aur restart ke baad bhi. Jawab aam `200` hai.
7. Jo `state` table me nahi wo `no_such_state` hai, aur uska kuch nahi rakha jaata.
8. Jis parcel ka koi scan nahi rakha gaya wo `no_such_parcel` hai.

## Aapko kya mila hai

| Naam | Kya karta hai |
|---|---|
| `{{next}}` | Upar wali table, aur `{{first}}` |
| `{{add}}` | Scan ko kitaab ke ant me likhta hai, ek file jo restart ke baad bhi rehti hai |
| `{{of}}` | Ek parcel ke saare likhe hue scan, us kram me jisme aaye |

Likhne aur padhne me thoda samay lagta hai, aur tab tak doosri requests chalti rehti hain. Kitaab wahi likhti hai jo use do.
