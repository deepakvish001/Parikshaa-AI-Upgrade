## Idea

Login batata hai ki koi kaun hai. Wo yeh nahi batata ki uska kya hai. Purane routes sirf itna poochte the ki "koi logged in hai?", isliye account wala har person ginti karke har parcel padh sakta tha: 41, 42, 43. Web par yeh sabse aam holes me se ek hai. Kaam par ise IDOR ya broken object level authorization kehte hain.

Ilaaj ek hi sawaal hai, har ek cheez ke liye: **kya yeh usi person ka hai jo pooch raha hai?**

## Ek-ek kadam

**1. Parcel dhoondhne ki ek hi jagah.** Id wale dono routes ko wahi do checks chahiye, isliye unhe saath rakho:

```js
function findMine(req) {
  const parcel = findParcel(req.params.id);
  return parcel?.flat === req.person.flat ? parcel : undefined;
}
```

Jo agla route likhega wo `findMine` bulayega, aur maalik ka check bhool nahi sakega.

**2. "Hai hi nahi" aur "aapka nahi" ka ek hi jawab.** `403` kehta: yeh hai, par aapke liye nahi. Tab anjaan aadmi gin sakta hai ki society me kitne parcels aate hain, ya dekh sakta hai ki koi flat is hafte khaali hai. Dono ke liye ek hi `404` ho to jaanne ko kuch bachta hi nahi. `findMine` dono me `undefined` deta hai, isliye route khud bhi farak nahi bata sakta.

**3. Order ka dhyan rakho.** Pehle hi liye ja chuke parcel par route `409` bhi deta hai. Agar yeh sawaal pehle aaye, to number 41 try karne wala anjaan aadmi "pehle hi liya ja chuka" sunega, aur jaan jaayega ki wo wahan tha. Sabse pehle maalik ko poocho.

**4. List aur uski ginti.** Pehle filter karo, phir gino. Chhoti list ke saath poori society ka total bhi zyada bata deta hai.

## Aam galtiyan

- **Flat ko `?flat=` se lena.** Bhejne wala wahan koi bhi flat likh sakta hai. Sahi flat sirf login jaanta hai.
- **Padhne par check, karne par nahi.** Log wo page test karte hain jo dikhta hai, aur button ke peeche wala route bhool jaate hain.
- **Check ki jagah lambi random ids.** Unka andaza lagana mushkil hai, par ids links, logs aur screenshots me ghoomti hain. Check phir bhi chahiye.

Database ho to maalik sawaal ke andar hi jaata hai: wo parcel dhoondho jiski id yeh ho **aur** flat yeh ho. Tab galat parcel database se bahar aata hi nahi. Asli server ek hi person ke bahut saare `404` apne log me bhi likhta hai, kyunki ho sakta hai koi ginti kar raha ho.

## Poora solution

[[code-tabs]]
