## Idea

Kisi line par bharosa karne se pehle poocho: ise **kisne likha**? Aage gateway ho to hamara server customer se kabhi milta hi nahi. Uske connection ke doosre sire par hamesha gateway hai, isliye har customer ka address ek hi hai, aur teesra mana ho jaata hai.

Gateway headers me batata hai ki kisne call kiya. Par header sirf text hai, aur wahi text customer bhi likh sakta hai. Isliye do sawaal hain: kya gateway hai bhi, aur header ka kaun sa hissa uske haath ka hai?

## Ek-ek kadam

**1. Kaun si entry sach hai?** Ye list lo:

```
X-Forwarded-For: 198.51.100.1, 203.0.113.55
```

Gateway aakhir me likhta hai. Isliye aakhri entry wo hai jo gateway ne **dekha**, aur usse pehle sab wo hai jo kisi ne **kaha**. Hum ek hop peeche ginte hain, aur nahi:

```js
if (behindGateway) app.set("trust proxy", 1);
```

Ab `req.ip` aakhri entry hai. `req.protocol` aur `req.host` baaki do headers ke hisaab se chalte hain, isliye link ko apna `if` nahi chahiye. Is line ke bina Express aise kisi header ko nahi maanta, aur teeno connection ki baat karte hain.

**2. Gateway ki apni setting hai.** Server ke aage kuch khada hai ya nahi, ye network ki baat hai. `NODE_ENV` ko iska pata nahi. Warna bina gateway wala production har caller ki baat maan leta.

**3. Production kya badalta hai.** Cookie `Secure` ho jaati hai, isliye browser use sirf `https` se bhejta hai. Ise `req.secure` se mat lo: ek galat header, aur cookie khuli chali jaati hai. Aur customer ab error me hamare paths nahi padhta:

```js
if (status >= 500) console.error(error);
```

Ye line jawab ke saath hai, uski jagah nahi. Jo customer se chhupate hain wo hume khud chahiye.

## Aam galtiyan

- **`app.set("trust proxy", true)`.** Ye poori list maan kar pehli entry leta hai. Har baar naya address likho, aur do ki limit gayab. Padosi ka address likho, aur uske dono pickup aap kha gaye.
- **`if (process.env.BEHIND_GATEWAY)`.** Text `"false"` bhi true hai.
- **Sab ke liye ek hi flag.** Phir gateway ke saath rehearsal ho hi nahi sakti.

Ek ke peeche ek do gateway hon to number 2 hai. Ye aapki apni machines ki ginti hai, andaaza nahi. Aur `NODE_ENV=production` khud Express ko bhi badalta hai: uska apna error page tab stack nahi dikhata.

## Poora solution

[[code-tabs]]
