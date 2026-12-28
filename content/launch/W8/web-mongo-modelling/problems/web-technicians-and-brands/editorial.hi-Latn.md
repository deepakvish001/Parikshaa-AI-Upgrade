## Idea

Technicians aur brands **many to many** hain. Tables me iske liye teesra table chahiye. Documents me list do me se ek taraf reh sakti hai, isliye poocho: **chhoti list kis taraf hai?** Technician zyada se zyada das brands jaanta hai, aur ye nahi badlega. Brand ke hazaaron technicians hain, aur har mahine badhte hain. List technician ke paas honi chahiye.

Doosri taraf ka sawaal khoya nahi. `{ "brands.id": "mi" }` har us technician ko dhoondhta hai jiski list me wo brand hai. `brands.id` par index ho to ye tez rehta hai, aur indexes wala chapter dikhata hai kaise.

## Ek-ek kadam

**1. Card ko naam chahiye, isliye naam copy karo.** Andar sirf ids hon to har card ke liye `brands` me dobara dekhna padega. Copy se card ek chakkar me aata hai.

**2. Ek hi baar jodo.** Dekhna aur likhna ek hi command hai. Filter update ko tabhi jaane deta hai jab kisi element ki ye id na ho:

```js
technicians.updateOne({ _id: id, "brands.id": { $ne: brandId } }, { $push: { brands: { id, name, since } } });
```

Kuch match nahi hua, to ya brand pehle se tha ya aisa technician hai hi nahi. Card padhne se pata chal jaata hai.

**3. Naam badle to copy ki keemat chukao.** Pehle brand, phir saare cards. `arrayFilters` ke saath `$[one]` sahi element par ishaara karta hai. Card par ek brand ek hi baar hota hai, isliye `"brands.$.name"` bhi chalega.

## Copy karna theek hai?

| Copy karo | Copy mat karo |
|---|---|
| bahut baar padha jaata hai, badalta lagbhag kabhi nahi: brand ka naam | har waqt badalta hai: kitne jobs khule hain |
| chhota | lambe texts, photos |

Naya naam do commands me likha jaata hai. Unke beech kuch cards par purana naam dikhta hai, aur program wahin ruk jaaye to wahi reh jaata hai. Wahi naya naam dobara bhejne se ye theek ho jaata hai. Aur usi pal likhi gayi training me bhi purana naam aa sakta hai. Brand ke naam ke liye ye chalta hai; paise ke liye nahi chalega.

## Aam galtiyan

- **Objects ke liye `$addToSet`.** Ye poora object compare karta hai. Alag `since` matlab alag element.
- `$[one]` ki jagah **`$[]`**: card ke har brand ko naya naam mil jaata hai.
- **Pehle padhna, phir `$push`.** Ek saath aayi chaar requests, sab padhti hain "nahi hai".
- **List lambi taraf rakhna.** Das technicians tak achha chalta hai, aur document zyada se zyada 16 MB ka ho sakta hai.

## Poora solution

[[code-tabs]]
