## Idea

Pehle jise bill chahiye tha, use pata hona chahiye tha ki file kahan padi hai. Package ho to use sirf ek naam pata hota hai. `package.json` dono taraf ke beech ka vaada hai: jo bahar hai wo waisa hi rahega, jo andar hai wo kisi bhi din badal sakta hai.

## Card, ek-ek line

**`name` aur `version`.** Naam wahi hai jo doosre `from` ke baad likhte hain. `@` ke baad wala hissa scope hai, yaani kis parivaar ka hai. Version me teen numbers hote hain: pehla tab badhta hai jab purane users ko kuch badalna pade, doosra nayi cheez par, teesra repair par.

**`exports`.** Darwazon ki list. Left side wo hai jo doosre likhte hain, sirf naam ke liye `.`. Right side uske peeche ki file hai:

```json
"exports": {
  ".": "./src/bill.js",
  "./rates": "./src/rates.js"
}
```

Jiska darwaza nahi, use naam se import nahi kar sakte. Isliye Raju kal `round.js` ka naam badal de, to bahar kisi ko pata bhi nahi chalega. Package ke andar ki files ek doosre ko pehle ki tarah `./` se hi import karti hain.

**`scripts`.** Un commands ke chhote naam jo koi yaad nahi rakhna chahta. `npm run full-month` ek ko chalata hai, aur `node --run full-month` bhi. Doosra jaldi shuru hota hai, kyunki khud npm start nahi hota, par wo `prefull-month` aur `postfull-month` wale extra scripts chhod deta hai jinhe npm dhoondhta hai. `start` aur `test` ke liye npm me aur chhota form hai: `npm start`, `npm test`.

**`engines`.** Code kis Node ke liye bana hai. `>=22` ka matlab hai 22 aur uske baad aane wale sab. Fit na ho to npm sirf warning deta hai, jab tak setting `engine-strict` on na ho.

## Aam galtiyan

- **Sirf `main`.** Ye purana field hai aur ek file ka naam batata hai, par kuch band nahi karta, aur package iske sahare khud ko import nahi kar sakta.
- **`"./*": "./src/*.js"`.** Ek line me dono paths chal jaate hain, par `round` bhi khul jaata hai. Phir koi use kar leta hai, aur tum use chain se kabhi badal nahi sakte.
- **"Ya usse naya" ke liye `^22.0.0`.** `^` 22 ke andar hi rehta hai, isliye Node 26 ko mana ho jaata hai.
- **Bina `node` ke script.** Script poori command line hoti hai. Akela `desk.js` koi command nahi.

Kaam par naya saathi sabse pehle `package.json` kholta hai: scripts batate hain ki project kaise start aur test hota hai. Jo project kabhi publish nahi hona, usme `"private": true` bhi likhte hain.

## Poora solution

[[code-tabs]]
