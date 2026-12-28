## Idea

`default` ka matlab hai "baaki sab". Jis din ye likha gaya tha, baaki sab me sirf `dues` tha. Phir naya kind aaya, aur `default` ne bina pooche use andar le liya. Har kind ka naam khud likho, aur `default` us case ke liye chhodo jo hona hi nahi chahiye.

## Kadam dar kadam

**1. Dono purane functions ko saath me dekho.** Galti dono me ek hi hai, par type error sirf `text` me hai: wo `amount` padhta hai, jo postponed notice me hota hi nahi. `urgency` koi field nahi padhta, isliye wahan kisi ne nahi bataya. Do me se ek ne awaaz ki, ye bas kismat thi.

**2. Har kind ko apna `case` do.** Chaar cases ke baad TypeScript chaaron shapes kaat chuka hai. `default` branch me `notice` ka type tab `never` hai: aisi value jo ho hi nahi sakti.

**3. Iska faayda uthao.**

```ts
default:
  return unreachable(notice);
```

`unreachable` sirf `never` leta hai. Ek `case` hata kar dekho: compiler kehta hai `Argument of type 'Postponed' is not assignable to parameter of type 'never'`. Jo kind tum bhoole, wo uska naam leta hai. Ab jab bhi kinds badhenge, dono files me yahi hoga.

**4. Jo field gayab ho sakta hai, use dekho.** `newDay?: string` text hai ya `undefined`. Chhaapne se pehle poochho.

## Aam galtiyan

- **Meetha sa `default`**, jaise "see the office". Page shaant dikhta hai, aur padhne wale ko kabhi pata nahi chalta ki cleaning ka din badal gaya.
- **Ek function theek kiya, doosra bhool gaye.** `urgency` ab bhi postponed notice ko dues ke saath sabse neeche bhejta hai. Koi error nahi batata.
- **`moved to undefined`.** Template gayab value ko shabd bana kar chhaap deta hai.
- **`default` branch me `as`.** Aaj ke chaar kinds sahi aate hain. Paanchva chupchaap postponed maan liya jaayega.

## Poora solution

[[code-tabs]]
