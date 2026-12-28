Ek society apna office web par chalati hai. Kaun kya kar sakta hai, yeh ek hi sheet par likha hai, `rules.json`. Par code me uske apne purane rules hain, aur jo wo nahi jaanta use jaane deta hai. Sunday ko ek resident ne apne hi dues cancel kar diye.

**`may.js` me `may` aur `guard` naye sire se likho, taaki darwaza sirf sheet se khule.**

```json
{"hall:see": "public", "pump:switch": ["watchman"]}
```

Rule ya to `"public"` hai, yaani sabke liye, bina login ke bhi, ya roles ki ek list. Baaki sab kuch sabke liye band hai, secretary ke liye bhi:

- aisa action jo sheet par nahi hai, uska naam chahe kuch bhi ho,
- aisa route jiska koi action nahi,
- kisi aur tarah ka rule, jaise `true`, `null` ya bina list ke `"secretary"`, aur khaali list.

`may(person, action)` `true` ya `false` deta hai. `person` `{id, flat, name, role}` hai, ya `null` agar koi logged in nahi hai.

`guard(action)` wo middleware deta hai jise `server.js` `doors.js` ke har route ke aage lagata hai. Wahan `action` gayab bhi ho sakta hai (`undefined`).

| Case | Jawab |
|---|---|
| Allowed | route chalta hai |
| Allowed nahi, koi logged in nahi | `401` |
| Allowed nahi, logged in hai | `403` |

Dono inkaar `{"error": "…"}` hain, shabd aapke apne, aur route nahi chalta. `GET /may/pump:switch` aapka `may` dikhata hai: resident ke liye `200` aur `{"may": false}`.

Office sheet badal kar server dobara start karta hai, aapke code ko chhue bina. Packages: `express` aur `cookie-parser`. Server `process.env.PORT` par sunta hai.
