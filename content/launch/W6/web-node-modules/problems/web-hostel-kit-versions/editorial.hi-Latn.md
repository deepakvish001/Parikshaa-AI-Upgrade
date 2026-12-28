## Idea

Do files versions ki baat karti hain, aur dono alag sawaal ka jawab deti hain. `package.json` batata hai ki tumhe kya **manzoor** hai. `package-lock.json` batata hai ki tumhe kya **mila**. Range ek ichchha hai, lock ek receipt.

## Nishaan kya vaada karte hain

Version me teen numbers hote hain: aisa badlaav jo purane users ka kaam tode, koi nayi cheez, ek repair.

- `^1.2.0` nayi cheezein aur repairs leta hai, par agla pehla number kabhi nahi. `npm install` khud yahi likhta hai.
- `~3.1.0` sirf repairs leta hai.
- `2.0.5` aur kuch nahi leta.

`1.0.0` se pehle package abhi apna roop dhoondh raha hota hai, aur doosra number bhi cheezein tod sakta hai. Isliye `^0.3.1` `0.3` ke andar hi rehta hai. (`^0.0.3` aur bhi sakht hai: use sirf wahi khud manzoor hai.)

## Ek-ek kadam

**1. Kaun se packages.** Dono lists ek object me daalo, doosri tabhi jab `--omit=dev` na ho. Jo list hai hi nahi, use spread karne se kuch nahi judta, isliye uske liye `if` nahi chahiye.

**2. Lock wala version** bas padh lo. Kuch nikaalna nahi hai: lock ka matlab hi yahi hai.

**3. Sabse naya.** Range ko manzoor versions rakho, phir unhe hissa-hissa compare karo, numbers ki tarah:

```js
return x[0] - y[0] || x[1] - y[1] || x[2] - y[2];
```

Pehla farak jo 0 nahi hai, wahi faisla karta hai.

## Aam galtiyan

- **Seedha `sort()`.** Wo text ko akshar-akshar compare karta hai, aur text `1.9.0` baad me aata hai, `1.11.2` pehle.
- **Aakhir me publish hua version lena.** Purane version ka repair kisi bahut naye version ke baad bhi nikal sakta hai.
- **Install hua version range se padhna.** `^1.2.0` sirf batata hai ki shuru kahan se karna hai.
- **`0` se shuru hone par bhi `^` ko waisa hi maanna.** Tab `0.4.0` andar aa jaata hai aur kit tod sakta hai.

## Kaam par

`npm install` lock file badal sakta hai. `npm ci` kabhi nahi badalta: wo `node_modules` delete karta hai, lock me likha install karta hai, aur lock aur `package.json` me farak ho to error dekar ruk jaata hai. Isliye lock file code ke saath commit hoti hai, aur servers aur test machines `npm ci` chalate hain. Tab "mere computer par chalta hai" ka matlab har jagah wahi versions hota hai.

Server par `npm ci --omit=dev` chalta hai. Test tools aur checkers `devDependencies` me jaate hain (`npm install --save-dev`); chalta hua program jo import karta hai wo `dependencies` me. Galat list me daala, to program sirf server par rukega.

Asli programs ye comparison `semver` package par chhod dete hain.

## Poora solution

[[code-tabs]]
