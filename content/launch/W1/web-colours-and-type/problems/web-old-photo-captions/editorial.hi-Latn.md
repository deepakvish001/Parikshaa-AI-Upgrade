## Idea

Kisi cheez ko aar-paar dikhne wala banane ke do tareeke hain, aur dono alag sawaal ka jawab hain. **See-through colour** sirf ek paint badalta hai: yahan background, aur kuch nahi. Property `opacity` **poore bane hue element** ko badalti hai, uske andar ki har cheez ke saath. Caption ko pehla chahiye, bahar gayi photo ko doosra.

## Kadam-kadam

**1. Sirf panel ka paint.** Wahi colour chauthe number ke saath likho, jise alpha kehte hain. `#20160e` decimal me 32, 22, 14 hai:

```css
.caption { background: rgb(32 22 14 / 70%); }
```

70% batata hai ki paint kitna solid hai, isliye photo ka 30% aar-paar aata hai. Shabdon ka apna paint `color` me hai, aur wo ab bhi poora solid hai. Likhne ka purana tareeka, `rgba(32, 22, 14, 0.7)`, yahi matlab rakhta hai.

**2. Poori drawing.** Picture kai shapes se bani hai: aasmaan, nadi, paal, naav. Unhe ek saath halka karna hai, ek bani hui picture ki tarah:

```css
.on-loan .picture { opacity: .35; }
```

**3. Sahi element par lagao.** `.on-loan` par `opacity` card, caption aur stamp ko bhi saath le jaati. Picture aur caption card ke andar padosi hain, isliye ek ko halka karne se doosra waisa hi rehta hai.

## Child ise wapas kyun nahi kar sakta

Browser pehle element ko uske saare children ke saath banata hai, phir us result ko see-through karta hai. `opacity: 1` wala child us tasveer ke andar poora solid hai, par tasveer to phir bhi halki ho jaati hai. Isliye raasta yahi hai: chhota element chuno, ya see-through colour use karo.

## Aam galtiyan

- **Caption par `opacity: .7`.** Panel sahi dikhta hai, par ab akshar bhi 70% solid hain, aur patri shabdon ke beech se nikalti hai.
- **Number ulta samajhna.** Alpha batata hai ki paint kitna hai, ye nahi ki kitna aar-paar dikhta hai. 30% par panel lagbhag gayab ho jaata hai, aur halke shabd halki photo par reh jaate hain.
- **Card ke andar sab kuch halka karna.** `.on-loan > *` caption aur stamp tak bhi pahunchta hai, jabki wahi do cheezein batati hain ki photo halki kyun hai.
- **Bhool jaana ki baaki photos me bhi wahi class hai.** Akela `.picture` poore room ko halka kar deta hai.

## Poora solution

[[code-tabs]]
