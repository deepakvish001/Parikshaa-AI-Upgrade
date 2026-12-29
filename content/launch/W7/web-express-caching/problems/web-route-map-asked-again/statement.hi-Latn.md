**`answer.js` me `answerMap` likho**, jo `GET /maps/:route` ka jawab deta hai, taaki jo map caller ke paas pehle se hai wo dobara na banaya jaaye. Map banana mehenga hai. `maps.js` `stamp(route)` (tez) aur `draw(route, kind)` (slow) deta hai.

**Kaun sa kind.** `Accept` tay karta hai: `application/json` ya `image/svg+xml`. Kuch bhi chalega: JSON. Dono nahi chalenge: `406` aur `{"error": "..."}`. Unknown route: `404` aur `{"error": "No such route"}`.

**Har `200` aur `304`** ke saath jaata hai

- `ETag`: double quotes me ek tag. Map ke har badlaav par ye badalta hai, ek second me do badlaav hon tab bhi, aur JSON aur SVG ke tags alag hote hain.
- `Last-Modified`: stamp ka `changedAt`, HTTP date ki tarah
- `Cache-Control: no-cache`, aur ek `Vary` jisme `Accept` ho

**Caller ki copy abhi bhi sahi hai:** `304`, koi body nahi, **aur kuch draw nahi hota**.

- `If-None-Match` me kai tags ho sakte hain, aur tag ke aage `W/` ho sakta hai. Ek match kaafi hai; `W/` se koi farak nahi padta.
- `If-Modified-Since` tabhi maana jaata hai jab `If-None-Match` na ho: copy sahi hai agar us second ke baad map nahi badla.

Example: `GET /maps/47` se `200` aur ek tag milta hai. Wahi request us tag ke saath `If-None-Match` me bhejo to `304` milta hai, aur `GET /draws` ab bhi `{"draws": 1}` kehta hai.

Server `process.env.PORT` par sunta hai; `server.js` taiyaar hai. Aap `express` aur Node ke apne modules use kar sakte hain.
