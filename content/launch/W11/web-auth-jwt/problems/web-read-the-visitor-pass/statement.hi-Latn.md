Ek housing society ki app har visitor ko ek pass deti hai: teen parts ka ek lamba text, jinke beech me dot hota hai. Committee jaanna chahti hai ki usme kya likha hai, aur kahin wo zaroorat se zyada to nahi bolta. **`read.js` ke dono functions likho.**

Teen parts hain: header, payload aur signature. Pehle do JSON objects hain, jo UTF-8 me aur phir base64url (letters, digits, `-` aur `_`) me likhe hain.

| Function | Kya deta hai |
|---|---|
| `readPass(text)` | `{header, payload}`, dono objects, ya `null` |
| `privateIn(payload)` | payload ke un names ki list jo `private.js` ke `privateNames` me bhi hain |

`server.js` dono ko use karta hai. `POST /passes/read` par `{"pass": "…"}` bhejo to jawab `200`:

```json
{
  "header": {"alg": "HS256", "typ": "JWT"},
  "payload": {"name": "Kabir", "flat": "B-204", "phone": "00000 12345"},
  "private": ["phone"]
}
```

- Kisi bhi script ka naam, aur emoji bhi, waisa hi nikalta hai jaisa likha gaya tha.
- `readPass` tab `null` deta hai, aur route `400`, jab value text na ho, teen se kam ya zyada parts hon, ya header ya payload JSON object na ho. List, number aur `null` yahan object nahi hain.
- Signature ko mat jaancho: galat signature wala pass bhi waise hi padha jaata hai.
- `privateIn` sirf names dekhta hai, values kabhi nahi. Order kuch bhi ho sakta hai. Kuch private na ho to `[]`.

Try karne ke liye `POST /practice/pass` par `{"claims": {"name": "Kabir"}}` bhejo: wo is payload wala pass banata hai. Package sirf `express` hai. Server `process.env.PORT` par sunta hai.
