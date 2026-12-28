## Idea

Request apne address ke alawa bhi bahut kuch laati hai. Uske headers batate hain ki kaun pooch raha hai aur use kya pasand hai. Jawab ke bhi headers hote hain, jo batate hain ki kya bheja gaya. Pehle wale `req.get` se padhte hain, doosre wale `res.set` se likhte hain. Language chunna ek chhota sa mol-bhaav hai: caller apni pasand ki list deta hai, hum apne paas ki list dete hain.

## Ek-ek kadam

**1. Screen ka number.**

```js
const screen = req.get("X-Screen");
if (!screen) return res.status(400).json({ error: "Which screen is asking? Send X-Screen" });
res.set("X-Served-To", screen);
```

`!screen` gayab header aur khaali header, dono par true hai. Number turant set hota hai, stop dhoondhne se pehle. Ek baar set hua header set hi rehta hai, isliye `404` ke saath bhi jaata hai.

**2. Language.** `hi-IN, en;q=0.5` me `q` batata hai ki language kitni chahiye, 0 se 1 tak. `q` na ho to wo 1 hai. Yaani text ka kram zyada kuch tay nahi karta, aur hume text khud nahi kaatna chahiye. Ye kaam Express karta hai:

```js
const language = req.acceptsLanguages("en", "hi", "mr") || "en";
```

Ye hamari teen me se sabse achchhi deta hai, aur `hi-IN` ko hamare `hi` se mila deta hai. Koi bhi nahi chahiye to `false` deta hai, isliye `|| "en"` zaroori hai. Header hi na ho to sab chalega, aur hamari list ki **pehli** language jeet jaati hai. Isi liye `en` sabse aage hai.

**3. Batao kya bheja.** `Content-Language` se screen jaanti hai ki kaun si awaaz ya font lena hai. Kaam par log `Vary: Accept-Language` bhi jodte hain, taaki beech ka cache ek padhne wale ki language doosre ko na de de.

## Aam galtiyan

- **Header ke pehle do letters le lena.** `en;q=0.3, mr;q=0.9` ko Marathi chahiye, milti hai English.
- **Express ko `Object.keys(board)` dena.** Data me `hi` pehle hai, isliye jo screen kuch nahi maangti use Hindi milti hai.
- **`false` ko bhool jaana.** `board[false]` `undefined` hai: board bina naam ke aata hai, aur `Content-Language` me `false` likha hota hai.
- **`X-Served-To` aakhri line me set karna.** `404` usse pehle hi ja chuka hota hai.
- **`req.headers["X-Screen"]` padhna.** Node naam chhote letters me rakhta hai, isliye ye hamesha `undefined` hai. `req.get` har tarah ke letters leta hai.

## Poora solution

[[code-tabs]]
