## Sochne ka tareeka

Parcels ki har list try nahi ho sakti. Isliye poocho ki jawab **badalta** kahan hai. 20 aur 30 kilos ke beech kuch nahi hota. 100 aur 101 ke beech parcel ka jaana band ho jaata hai. Galtiyan aisi hi jagah rehti hain, kyunki wahin kisi ne `<` aur `<=` me se ek chuna tha.

Har limit ke liye ye cases lo:

- **none**: khaali list
- **one**: ek akela parcel
- **the limit**: bilkul 5 parcels, bilkul 100 kilos
- **one past it**: 6 parcels, 101 kilos

150 kilos wala test galat nahi hai, par wo 100 ki limit aur 105 ki limit me fark nahi bata sakta.

## Cases ki table

Jin nau tests me sirf data alag ho wo ek hi lines ki nau copies hain. Data ko list me rakho aur tests loop ko banane do:

```js
for (const { name, kilos, goes, waits } of cases) {
  test(name, () => {
    const parcels = kilos.map((weight, i) => ({ id: `P${i + 1}`, kilos: weight }));
    assert.deepEqual(loadVan(parcels), { goes, waits });
  });
}
```

Ab naya case bas ek line hai, aur table ko upar se neeche padh kar dikh jaata hai ki kya chhoot gaya. Har line phir bhi apne naam wala test banti hai, isliye report batati hai ki kaunsa case toota.

## Ek bug, ek test jo use dekhe

Kaise pata chale ki test kisi kaam ka hai? `load.js` ki copy banao, usme ek rule todo, aur dekho: koi test red hona chahiye.

| Copy me badlaav | Kaunsa case dekhta hai |
|---|---|
| 5 parcels ke liye `<` ki jagah `<=` | chhatha parcel rukta hai |
| 100 kilos ke liye `<=` ki jagah `<` | bilkul 100 kilos jaata hai |
| pehla parcel hamesha jaata hai | 101 kilos ka ek parcel |
| khaali list par `waits` nahi | koi parcel nahi |

Kuch bhi red na ho to tumhe ek chhoota hua test mil gaya, isse pehle ki customer ko bug mile.

## Aam galtiyan

- **Sirf limit se door ke cases.** Wo lagbhag har bug ke saath green rehte hain.
- **Sirf `goes` compare karna.** Dono lists se gaayab parcel, ya `waits` ka na hona, dikhta nahi. Poora jawab compare karo.
- **Khaali din bhool jaana.** Bahut se programs khaali list par fail hote hain.
- **Test me `goes` ko `load.js` jaise hi loop se nikaalna.** Tab test wahi bug dohraata hai. Jawab haath se likho.

## Poora solution

[[code-tabs]]
