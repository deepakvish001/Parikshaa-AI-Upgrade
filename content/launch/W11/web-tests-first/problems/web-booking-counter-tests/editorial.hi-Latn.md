## Do tarah ke tests

**Ek function** ka test chhota aur saaf hota hai. Wo red ho to pata hota hai ki kahan dekhna hai, aur kinaare tak pahunchna aasaan hai: `chargedKilos(2000)` ek line hai. **Poore raaste** ka test `book` se hokar jaata hai, jaise clerk jaata hai. Galti ki jagah wo kam batata hai, par sirf wahi dekhta hai ki tukde aapas me baithte hain ya nahi.

Dono chahiye. Chaar sahi functions se bhi galat counter ban sakta hai: `book` ke haath me grams bhi hain aur kilos bhi, aur wo galat wala aage de sakta hai.

## Tukde: kinaara dhoondho

Har rule ke liye wo value chuno jahan galat version ka jawab alag aaye:

- Bilkul poora kilo aur ek gram zyada: 2000 aur 2001.
- Aise PIN codes jo sirf doosre digit me alag hain. `"641001"` aur `"682001"` dono 6 se shuru hote hain, phir bhi `far` hain.
- Label ke liye 20 kilo aur 21 kilo.
- 0 grams, pehla weight jo mana hona chahiye.

## Poora raasta: jawab haath se nikaalo

**3400** grams ka parcel book karo, 3000 ka nahi. Charge hone wale kilo 4 hain, to daam 40 + 3 × 15 = 85 hai. Agar `book` seedhe weight se, yaani 3.4 kilo se charge karta, to 76 batata. 3000 grams par dono tarike 70 batate hain, aur bug chhup jaata hai.

Expected value ki jagah `charge(chargedKilos(3400), "near")` mat likho. Tab `charge` ka bug dono taraf hoga aur dono barabar niklenge. 85 likho.

## Jiska waada hai wahi compare karo, zyada nahi

Jo tests sahi code par red hote hain unhe log band kar dete hain, aur phir wo kisi ko nahi bachate. Isliye booking me se pata wali fields nikaalo:

```js
const { zone, kilos, rupees, labels } = book(parcel);
assert.deepEqual({ zone, kilos, rupees, labels }, { zone: "near", kilos: 4, rupees: 85, labels: [] });
```

Labels ko `labels.toSorted()` se apne order me lao, aur error se uska code poocho:

```js
assert.throws(() => book({ ...parcel, grams: 0 }), { code: "BAD_WEIGHT" });
```

## Aam galtiyan

- **Sirf tukde.** Sab green, aur har halka parcel do log maangta hai.
- **Sirf `book`, aasaan parcels ke saath.** Andar ke kinaare kabhi try nahi hote.
- **Error ke shabd.** Koi spelling theek karta hai aur das tests red ho jaate hain.

## Poora solution

[[code-tabs]]
