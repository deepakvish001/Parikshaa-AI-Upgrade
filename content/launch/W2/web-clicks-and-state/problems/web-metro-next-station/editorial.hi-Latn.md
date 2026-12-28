## Idea

Yahan do cheezein nayi hain. Page ko click ka **intezaar** karna hai, aur ek click se doosre click tak kuch **yaad** rakhna hai. Pehle kaam ke liye `addEventListener` hai. Doosre ke liye ek aam variable kaafi hai, bas wo sahi jagah par ho.

## Kadam-kadam

**1. Jagah yaad rakho.** Naam mat rakho, list me uska number rakho. Number se agla naam hamesha mil jaata hai.

```js
let place = 0;
```

Ye line function ke bahar hai. Ye ek hi baar chalti hai, jab page khulta hai, aur jab tak page khula hai tab tak variable zinda rehta hai.

**2. Likho ki ek click kya karta hai.** Ek aage jao, phir sign badlo:

```js
place += 1;
station.textContent = STATIONS[place];
```

**3. Ant me ruko.** 6 naam ki list me jagah 0 se 5 tak hoti hain, isliye aakhri jagah `STATIONS.length - 1` hai. Agar hum pehle se wahin hain, to `return` kuch bhi badalne se pehle function se bahar le aata hai. Note tab likha jaata hai jab nayi jagah aakhri ho, usi click me.

**4. Function button ko do.**

```js
next.addEventListener("click", goOn);
```

Ise aise padho: "button, jab click aaye, tab `goOn` chalao". Browser function ko apne paas rakhta hai aur baad me chalata hai, har click par ek baar. Button par Enter aur Space bhi click hi gine jaate hain, isliye keyboard bina kisi extra code ke chalta hai.

## Aam galtiyan

- **Brackets ke saath `goOn()` likhna.** Brackets ka matlab hai "abhi chalao". Tab sign page khulte hi aage badh jaata hai, aur button ko chalane ke liye kuch nahi milta.
- **Function ke andar `let place = 0`.** Har click phir 0 se shuru hota hai, isliye sign hamesha `Old Market` dikhata hai.
- **Ant me na rukna.** `STATIONS[6]` hai hi nahi, isliye sign khaali ho jaata hai.
- **Note ek click der se.** Agar use tabhi likho jab koi aakhri station ke *baad* click kare, to `Airport` par logon ko utarne ke liye koi nahi kehta.

## Poora solution

[[code-tabs]]
