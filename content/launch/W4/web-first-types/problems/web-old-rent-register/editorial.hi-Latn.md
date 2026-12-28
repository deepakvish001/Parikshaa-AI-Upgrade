## Idea

`any` aur `unknown` dono har value le lete hain. Fark uske baad aata hai. `any` ke saath kuch bhi karo, koi nahi jaanchta. `unknown` ke saath tab tak kuch nahi kar sakte jab tak poochh na lo. Bahar se aaye data ke liye `unknown` hi imaandaar type hai.

## Kadam dar kadam

**1. Do jagah `unknown` likho aur jo aaye use padho.** `'entry' is of type 'unknown'` `entry.length` par hai, aur `Type 'unknown' is not assignable to type 'number'` `return entry` par. Dono lines ne aisi value par bharosa kiya jise kisi ne dekha hi nahi tha. Isi tarah text `"1450"` ko `+ 50` mila aur wo `145050` ban gaya. First floor par to `null.length` ne page hi rok diya.

**2. `typeof` se poochho.** Wo page chalte waqt asli value ko dekhta hai, aur TypeScript tumhare sawaal ke saath chalta hai:

```ts
if (typeof entry === "number") return !Number.isNaN(entry);
```

**3. Text ko dhyan se dekho.** Agli branch ke andar `entry` ek `string` hai, isliye `trim` chalta hai. `Number("")` `0` deta hai, isliye khaali text ka apna test chahiye:

```ts
if (typeof entry === "string") return entry.trim() !== "" && !Number.isNaN(Number(entry));
return false;
```

**4. Asli number do.** `Number` koi bhi value leta hai aur hamesha number deta hai, aas-paas ke spaces chhod kar:

```ts
return Number(entry);
```

## Aam galtiyan

- **`entry: number` likh dena.** Koi error nahi bachta, aur page phir bhi `₹145050` dikhata hai. Page chalte waqt types hote hi nahi: wo tumhara code jaanchte hain, koi value nahi badalte.
- **Har cheez par `Number(entry)`.** `Number(null)` `0` hai aur `Number(true)` `1`, isliye dono rooms se paise maange jaate.
- **`parseFloat`.** Wo pehle akshar par ruk jaata hai aur "800 and a sack of rice" me se `800` padh leta hai.
- **`if (entry)`.** Room 5 kiraya nahi deta. Uska `0` asli entry hai.

## Poora solution

[[code-tabs]]
