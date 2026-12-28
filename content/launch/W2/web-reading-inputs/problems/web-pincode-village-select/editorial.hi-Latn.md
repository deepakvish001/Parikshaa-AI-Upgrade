## Idea

Doosra select pehle par tika hai, aur line dono par. Isliye do kaam hain: `fillVillages` district badalne par doosri list banata hai, aur `showAddress` dono me se kisi ke bhi badalne par line likhta hai.

## Kadam-kadam

**1. Samjho ki select kya deta hai.** `district.value` chune hue option ki `value` hai, wo shabd nahi jo log dekhte hain. `Choose a district` ke liye HTML me `value=""` hai, isliye khaali text ka matlab hai "abhi kuch nahi chuna".

```js
const placesNow = () => PLACES[district.value] ?? [];
```

`PLACES[""]` hai hi nahi, aur tab `??` khaali list deta hai. "Koi district nahi" wale case ke liye ab alag code nahi chahiye.

**2. Options banao.** Option bhi baaki elements jaisa ek element hai: use banao, `value` aur text do. Phir poora content ek saath badlo:

```js
village.replaceChildren(firstOption, ...options);
village.value = "";
```

`replaceChildren` pehle ka sab kuch nikaal deta hai. `value` ko `""` karne se `Choose a village` phir se chun liya jaata hai.

**3. Lock ya unlock karo.** `village.disabled = options.length === 0` dono taraf sahi hai, kyunki ye har baar set hota hai.

**4. Line likho.** `showAddress` list me jagah ko uske **naam** se dhoondhta hai. Kuch na mile to poochhne wali line likhta hai. `fillVillages` use aakhir me bulata hai, kyunki script `#village` ko badle to usse `change` event nahi aata.

## Aam galtiyan

- **Sirf options jodna.** Akele `append` se Nashik ki jagahein Satara wali jagahon ke neeche lag jaati hain.
- **Purana address reh jaata hai.** List nayi hai, par envelope ab bhi `Dhom, Satara 412803` kehta hai. Koi use aise hi post kar dega.
- **Pin code se dhoondhna.** Panchgani aur Bhilar dono ka pin `412805` hai. Pin se khoj hamesha pehle wale ko paati hai, isliye Bhilar ko koi likh hi nahi sakta. Aisi cheez lo jo har entry me alag ho.
- **Sirf unlock karna.** Wapas `Choose a district` par jaane ke baad bhi khaali select khula rehta hai.

## Poora solution

[[code-tabs]]
