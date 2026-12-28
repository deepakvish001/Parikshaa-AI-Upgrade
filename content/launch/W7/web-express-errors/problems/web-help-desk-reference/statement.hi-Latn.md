Maa-baap help desk ki API se paani, doctor aur bus ke baare me poochte hain. Kuch tootta hai to unke phone par stack trace dikhta hai, hamare folders ke naam ke saath, aur hamara apna log khaali rehta hai. **`server.js` ka error handler dobara likho.** `help-desk.js` ke routes taiyaar hain, aur unke peeche ki kuch cheezein aaj kharaab hain. Server `process.env.PORT` par sunta hai.

**Inkaar** wo error hai jiska `status` 400 se 499 ho. Caller ko wahi status aur `{"error": "<its message>"}` milta hai, aur log me kuch nahi likha jaata.

**Fault** baaki sab hai jo throw ho. Caller ko `500` aur sirf ye milta hai:

```json
{"error": "Something went wrong", "ref": "…"}
```

`ref` aapka banaya hua text hai. Maa-baap ise padhkar sunate hain, aur hum log me wahi fault dhoondh lete hain. Isliye do faults ka `ref` kabhi ek jaisa nahi hota, restart ke baad bhi nahi.

Har fault ke liye log me, kisi bhi form me, ye hona chahiye:

- wahi `ref`, method aur address
- error ka message aur uska stack
- uske `cause` ka message, agar cause hai

Text, sada object ya `null` bhi throw ho sakta hai, `Error` hi ho zaroori nahi. Jawab wahi rehta hai, aur log me wo text, ya object ki fields hoti hain.

Isme se kuch bhi `NODE_ENV` par nirbhar nahi hai.

**Example.** `GET /water-points/9` ka jawab `404` aur `{"error": "There is no water point 9"}` hai.
