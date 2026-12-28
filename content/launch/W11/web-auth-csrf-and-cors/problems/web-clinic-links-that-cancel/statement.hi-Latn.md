Kuch patients ka appointment cancel mila, jabki unhone kuch dabaya hi nahi tha. Is site par ek seedha **link** cancel kar deta hai, aur ek doosra link logout. Mail program aur doosron ke page patient se pooche bina address khol sakte hain, aur patient ki cookie saath ja sakti hai.

**`routes.js` theek karo.** Hamare bheje reminder mail me yahi address hain, isliye ye khulne to chahiye hi:

| Address | `GET` aur `HEAD` | `POST` |
|---|---|---|
| `/appointments/:id/cancel` | `200` aur ek page jo poochta hai; kuch cancel nahi hota | Cancel: `303`, `/appointments` par |
| `/logout` | `200` aur ek page jo poochta hai; patient logged in rehta hai | Session khatam, `sid` saaf: `303`, `/` par |

- Dono page `askPage(question, address, button)` se banao. Uska button `address` par `POST` bhejta hai: use page ka apna address do, jaise `/appointments/a1/cancel`.
- Cancel ka address, `GET` ho ya `POST`: login ke bina `401`, anjaan id ya kisi aur patient ke appointment par `404`. Doosra `POST` phir se `303` deta hai.
- Logout ke baad purani session id se kuch nahi khulta.

**Do cookies**

- `sid`, patients ke liye, jo apne webmail ke link se aate hain: `HttpOnly`, `SameSite=Lax`.
- `desk`, reception ke liye, jo hamesha apna bookmark kholte hain: `HttpOnly`, `SameSite=Strict`.

**Example.** Kavita `/appointments/a1/cancel` kholti hai. Use sawaal dikhta hai, aur list me abhi bhi `booked` hai. Wo button dabati hai: `303`, aur list me `cancelled` aa jaata hai.

Aap `express` aur `cookie-parser` use kar sakte hain. Server `process.env.PORT` par sunta hai.
