## Maine kya dekha

Maine wahi kiya jo un do logon ne kiya. `ST-20418` ke liye link maanga, `GET /ops/outbox` me token padha, aur usi token se `POST /api/pin/reset` do baar bheja. Dono jawab `204` the. Phir maine `"next": "//annapurna-gas.example/pin"` ke saath sign in kiya, aur jawab me `"goTo": "//annapurna-gas.example/pin"` tha.

Yaani dono galtiyan server par hain, page bas kaha maanta hai.

## Link jo kabhi khatam nahi hota

Doosra reset kis baat par chalta hai? `pins.js` `consumerOf(token)` se poochta hai, aur `links.js` do baatein dekhta hai: token map me hai kya, aur 30 minute se naya hai kya. Kaam ho jaane par link ko map se **bahar** koi nahi nikalta. Uska ant sirf aadha ghanta hai, aur 6:20 uske andar aata hai.

Isi kami ka ek doosra darwaza bhi hai. Har naya SMS ek link jodta hai, aur purane pade rehte hain. Jo aadmi "Send me a link" teen baar dabaye, uske phone me account ki teen chaabiyan padi hain.

Dono ek chhote function se band hote hain:

```js
export function closeLinksOf(consumer) {
  for (const [token, link] of links) if (link.consumer === consumer) links.delete(token);
}
```

`makeLink` naya link banane se pehle ise bulata hai, aur `/reset` pin rakhne ke baad. Jagah maayne rakhti hai: agar ye pin dekhne se **pehle** chale, to teen digit type karne wale customer ka link gaya, aur use naya SMS chahiye.

## Address jo ghar se bahar le jaata hai

`goTo` wahi tha jo `next` me aaya, chahe kuch bhi ho. Shuru me slash dekh lena kaafi nahi, kyunki browser `//name` ko "doosri site, wahi protocol" padhta hai, aur `/\name` ko bhi waise hi. Isliye maine faisla unhi niyamon par chhoda jo browser use karta hai:

```js
const here = "http://annapurna.invalid";
return URL.parse(next, here)?.origin === here ? next : "/";
```

Padhne ke baad bhi address `here` par hai, to wo hamara hai. Dhyan do ki purani value hi bahar jaati hai, dobara banayi hui nahi, isliye `/?month=2026-09` ka mahina bana rehta hai.

## Chhoti repair kam kyun padti hai

- **Ek link par `used` ka nishaan** Shukla ji ki shikayat door karta hai, par das minute pehle wala SMS ab bhi chalta hai.
- **Sirf `//` ko mana karna** is ek message ko rokta hai. Agle me backslash hoga.
- **Hamesha `/` par jaana** safe hai, par wo monthly links toot jaate hain jo logon ko pehle sign in par bhejte hain.

## Ise pehle kaise dekhein

Jo cheez ek baar chalni chahiye, uske liye wo test likho jo use do baar kare. Aur bahar se aaye har address ke liye poocho ki aakhir me use padhta kaun hai: yahan browser padhta hai, isliye uska padhna maayne rakhta hai, hamara nahi.

## Poora solution

[[code-tabs]]
