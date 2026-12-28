## Kaun kiska wait karta hai

`await` wali chaar lines, ek ke neeche ek, saaf dikhti hain. Par wo ek aisi baat bhi kehti hain jo sach nahi: ki bus ke baare me tabhi poocha ja sakta hai jab mausam pata ho. Iski jagah ise likh kar dekho:

- `trekCalled` ko sirf address chahiye.
- `leaderOf`, `weatherIn` aur `busTo` ko trek chahiye, par ek doosre se kuch nahi.

Yaani do kadam hain, chaar nahi. Pehle ko akela hi rehna hai: gaon pata hone se pehle uska mausam koi nahi pooch sakta. Doosre me teen sawaal ek saath nikalte hain.

## Poochhna aur wait karna do alag cheezein hain

`busTo(trek.village)` call karte hi sawaal chala jaata hai aur ek promise milta hai. `await` sirf wait karta hai. `Promise.all` aise promises ki list leta hai jo **pehle se raaste me hain**, aur sabka wait karta hai:

```tsx
const [leader, weather, bus] = await Promise.all([
  leaderOf(trek.leaderId),
  weatherIn(trek.village).catch(() => "not known"),
  busTo(trek.village),
]);
```

Asli data me jeep ek database ya koi aur service hai. Har ek 200 ms le to purane page ko 800 ms chahiye aur isko 400 ms. Visitor ko ye farak mehsoos hota hai.

## Jab unme se ek fail ho

Ek bhi promise fail hote hi `Promise.all` fail ho jaata hai. Aksar yahi sahi hai: bina trek ke page ka koi matlab nahi. Mausam ek extra cheez hai, isliye uska fail hona list tak pahunchne se pehle ek value bana diya jaata hai. `Promise.allSettled` bhi chalta hai, par tab har result ko kholna padta hai.

## Jaldi jaanchna

`notFound()` dono kadmon ke beech me hai. Anjaan address wahin ruk jaata hai, isse pehle ki teen aur sawaal bekaar me jaayein.

## Ek aur tareeka

Teen chhote `async` components, saath-saath, har ek apna sawaal poochta hua, ye bhi ek saath nikalte hain: React ek ka wait karne se pehle saare children shuru kar deta hai. Jab page ke har hisse ka apna roop ho to ye aksar behtar hota hai. Par jo component doosre ke **andar** hai wo tabhi shuru hota hai jab bahar wala poora ho, aur tab chakkar wapas aa jaate hain.

## Aam galtiyan

- **List ke andar `await`.** `Promise.all([await a(), await b()])` ek ke baad ek wait karta hai, aur `Promise.all` ko bani-banayi values milti hain.
- **Pehle leader poochhna**, kyunki wo zyada zaroori lagta hai. Page par jo order hai uska poochhne ke order se koi lena-dena nahi.

[[code-tabs]]
