**`server.js` me log badlo** taaki wo bataye ki har request kaise khatam hui aur kitna time laga. Abhi line, jaise `GET /pots`, request aate hi likhi jaati hai. Request ka jawab khatam hone par `console.log` purani line ki jagah ek line likhe:

```
GET /pots 200 40ms
```

Yaani method, address, status aur time, beech me ek-ek space.

- **Address** poora wahi hai jaisa aaya tha, `?` aur uske baad ke hisse ke saath.
- **Status** wo hai jo request bhejne wale ko mila.
- **Time** us pal se chalta hai jab request server tak pahunchti hai, aur jawab poora hone tak. Use `clock.js` ke `now()` se lo: wo clock tabhi aage badhti hai jab kitchen kaam karta hai, isliye ek hi request hamesha utna hi time leti hai.

**Har request ki line banti hai**, jawab chahe koi bhi de:

| Request | Log ki line |
|---|---|
| `GET /pots/7`, aisa pot nahi hai | `GET /pots/7 404 10ms` |
| `POST /pots`, dish aur litres ke saath | `POST /pots 201 25ms` |
| `GET /pans?size=big`, koi route nahi | `GET /pans?size=big 404 0ms` |
| `/old` ke neeche kuch bhi | jaise `GET /old/pots 410 0ms` |
| `POST /pots` me toota hua JSON, jise Express mana karta hai | `POST /pots 400 0ms` |

Jawab khud sahi hain aur waise hi rehte hain. `clock.js` aur `kitchen.js` badle nahi ja sakte.
