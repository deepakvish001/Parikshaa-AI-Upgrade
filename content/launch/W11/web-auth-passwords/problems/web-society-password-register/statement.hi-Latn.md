Ek housing society apne residents ke login ke liye ek register rakhti hai. Aaj `seal.js` password ka ek tez hash banata hai, bina kisi salt ke. **`seal.js` me `makeSeal(password)` aise likho** ki chori hua register chor ke kaam na aaye. Ye us text ka promise deta hai jo password ki jagah rakha jaata hai:

`scrypt$1024$8$1$<salt>$<hash>`

- Kism `scrypt` hai. Cost `1024`, block size `8`, parallelization `1`. Ye cost chhoti hai, practice ke liye.
- Salt 16 random bytes ka hai, **har call par** naya, tab bhi jab do log ek hi password chunein.
- Hash wo 32 bytes hain jo `node:crypto` ka `scrypt` password, us salt aur in numbers se banata hai.
- Salt aur hash `base64url` me likhe jaate hain.
- Hash bante waqt kisi aur ko rukna nahi padta: server apna baaki kaam karta rehta hai.

Baaki sab diya hua hai: `POST /residents` ko `flat`, `name` aur `password` bhejo to `201`, `POST /login` ko `flat` aur `password` bhejo to `200` ya `401`, aur login par `check.js` aapka text padhta hai.

Try karne ke liye do address aur hain. `GET /practice/register` dikhata hai ki chor kya dekh sakta hai:

```json
[{"flat": "B-210", "kind": "scrypt", "cost": 1024, "blockSize": 8, "parallelization": 1, "saltBytes": 16, "hashBytes": 32, "othersWithThisHash": 0, "othersWithThisSalt": 0}]
```

`GET /practice/gate` ek hash banata hai aur ginta hai ki utni der me society ka gate kitni baar khul sakta tha: `{"gateOpened": 974}`. 1 ya usse upar ka har number sahi hai.

Server `express` use karta hai aur `process.env.PORT` par sunta hai.
