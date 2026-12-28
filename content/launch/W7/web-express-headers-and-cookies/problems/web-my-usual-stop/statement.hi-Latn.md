Mumbai me bahut log roz subah usi ek bus stop ka board kholte hain. Page ko wo stop yaad rehna chahiye, bina login ke: har insaan ka **apna browser** use cookie me rakhta hai. **`server.js` ke teeno routes poore karo.** Stops `stops.js` me hain, jise aap badal nahi sakte.

| Request | Jawab |
|---|---|
| `GET /board` | `200` aur cookie wale stop ka board; cookie na ho to `{"stop": null}` |
| `PUT /board/my-stop`, saath me `{"stop": "dadar-tt"}` | `200`, us stop ka board, aur cookie |
| `DELETE /board/my-stop` | `204`, aur browser cookie bhool jaata hai. Cookie thi hi nahi, tab bhi yahi |

Board aisa hota hai

```json
{"stop": "dadar-tt", "name": "Dadar TT", "buses": ["27", "85", "172"]}
```

**Cookie**

- Naam `myStop` hai, value wo code: `myStop=dadar-tt`.
- Wo 180 din chalti hai: header me `Max-Age=15552000`, seconds me.
- Wo sirf `/board` aur uske neeche ke addresses ko bheji jaati hai: `Path=/board`.

**Stop kya hai?** Sirf wo code jo `stops.js` me hai.

- `PUT` me kuch aur aaye, ya `stop` ho hi nahi: `400` aur `{"error": "..."}`, words aapke apne. Cookie set nahi hoti, aur pehle ki pasand bani rehti hai.
- Cookie purani ho sakti hai, ya haath se likhi hui. Usme koi stop na ho to `GET /board` waisa hi jawab deta hai jaise cookie ho hi nahi.

Server `process.env.PORT` par sunta hai. Aap `express` aur `cookie-parser` use kar sakte hain.
