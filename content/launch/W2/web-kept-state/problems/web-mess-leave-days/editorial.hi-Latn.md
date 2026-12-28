## Idea

Storage me jo pada hai wo kisi pichhle din ne likha tha: page ka purana version, ya koi save jo bigad gaya. Isliye use kisi ajnabi ke type kiye text jaisa samjho. **Ek function** koi bhi text leta hai aur hamesha dino ki saaf list deta hai. Baaki page sirf saaf lists dekhta hai, use aur shak nahi karna padta.

## Kadam-kadam

**1. Pehle naya roop, phir purana.** Jo text JSON nahi hai uspar `JSON.parse` error deta hai. `mon,thu` JSON nahi hai, isliye purana roop `catch` me aazmaya jaata hai:

```js
try {
  found = JSON.parse(text);
} catch {
  found = text.split(",");
}
```

`["mon","th` jaisa toota text bhi yahin aata hai. Uske tukde din ke naam nahi hain, isliye agla kadam unhe hata deta hai.

**2. Jaancho ki wo list hai.** `null`, `3` aur `{"mon":true}` teeno sahi JSON hain. Inme se koi list nahi hai:

```js
if (!Array.isArray(found)) return [];
```

Naya phone bhi isi me aa gaya: `getItem` `null` deta hai, aur `JSON.parse(null)` `null` hai.

**3. Hafte se poochho, list se nahi.**

```js
return DAYS.filter((day) => found.includes(day));
```

`["fri","mon","holiday","fri"]` ke liye ye `["mon","fri"]` deta hai: koi anjaan din nahi, kuch do baar nahi, hafte ke kram me.

**4. Ek function dikhata aur save karta hai.** `setDays(days)` **har** box ko tick ya untick karta hai, summary likhta hai aur saaf list save karta hai. Page khulna aur box tick karna, dono wahin khatm hote hain, isliye pehli visit ke baad purana text naye roop me hai.

## Aam galtiyan

- **Sirf parsing ke aas-paas `try`.** `JSON.parse("null")` error nahi deta. Error ek line baad aata hai.
- **Purana roop phenk dena.** Page khulta hai, par student ka wo do baar ka khaana banta hai jo usne mana kiya tha, aur paisa bhi lagta hai.
- **Tick karna par untick na karna.** Saved dino par sirf `checked = true` karne se pehle ke ticks wahin rehte hain.
- **List ke andar ki cheezon par bharosa.** Anjaan din ka koi box nahi hai, phir bhi wo gina jaata hai: ₹90 zyada.

## Poora solution

[[code-tabs]]
