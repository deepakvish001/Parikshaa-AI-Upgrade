## Sahi shelf par tests red kyon the

Starter ka pehla test kehta hai: pehle parcel ko place 1 milti hai. Rule kehta hai: parcel ko sabse chhoti **khaali** place milti hai. Dono baatein sirf khaali shelf par ek hain, aur khaali shelf ka waada kisi ne nahi kiya. Module load hua to us par kal ke do parcels the.

Isliye kya hona chahiye, ye kehne se pehle test ko pata hona chahiye ki wo kahan se shuru ho raha hai. Jo module state rakhta hai wo poori file ke liye ek hi baar load hota hai, aur file ka har test usi shelf ko chhoota hai.

## Har test ki pakki shuruaat

`beforeEach` har test se pehle ek function chalata hai. Module ke paas sahi function pehle se hai:

```js
import { beforeEach } from "node:test";

beforeEach(clearShelf);
```

Ab test upar se neeche tak apne pados ke bina samajh aata hai: jo chahiye wo rakhta hai, ek kaam karta hai, aur compare karta hai. Use kahin aur le jao, upar wala hata do ya use akela chalao, wo wahi baat kahega.

File ke upar ek baar clear karna kaafi nahi. Tab doosra test wahan se shuru hota hai jo pehle ne chhoda. Pehla red hua to uske baad wale bhi red ho jaate hain, aur pata nahi chalta ki kaunsa rule toota.

## Ek rule, ek test

Table par chalo aur har sentence se poocho: agar ye sach na ho to mujhe kya dikhega?

- **Sabse chhoti khaali place.** Do parcels ek ke baad ek rakho to 1 aur 2 tab bhi milte hain jab shelf sirf aage ginti jaaye. Rule tab dikhta hai jab neeche jagah khaali ho: do rakho, **pehla** wapas do, aur agle parcel ko 1 milna chahiye.
- **Wahi slip do baar.** Wahi number dobara, aur `freePlaces()` kam nahi hua.
- **Bhari shelf.** Saari places bharo, phir ek aur lao.
- **Jo hai hi nahi.** `giveBack` ko `null` dena chahiye. `node:assert/strict` ka `assert.equal` strict hai, isliye 0 `null` ki jagah nahi chalega.

## Madad karne wale function ka bhi rule hai

Har test `clearShelf` par bharosa karta hai, isliye uska apna test chahiye, sabse mushkil shelf par, yaani bhari hui:

```js
test("clearing a full shelf frees every place", () => {
  fillShelf();
  clearShelf();
  assert.equal(freePlaces(), PLACES);
});
```

Aakhri place bhari reh jaati to zyadatar doosre tests ko pata bhi nahi chalta, kyunki wo sirf shuru ki places use karte hain.

## Aam galtiyan

- **3 aur 4 maangna**, kyunki aaj wahan do parcels hain. Isse kal ke parcels test ka hissa ban jaate hain, aur kal test red hoga.
- **Sirf sabse naya parcel wapas dena.** Tab khaali hui place hi agli place bhi hai, isliye sabse chhoti place wala rule kabhi try nahi hota.

## Poora solution

[[code-tabs]]
