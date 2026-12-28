## Humne kya dekha

Do reports, do raaste. Ek ke baad ek lete hain, aur father se shuru karte hain. Unhone dono fields bhare the, aur network panel unse sehmat hai:

```
POST /api/demos/physics-12/requests   400
sent      {"student":"Sana Pathan","phone":"99210 77881"}
answer    {"error":"Name and phone are needed"}
```

Naam page se nikla. Server kehta hai uske paas naam nahi hai. Yaani wo dono ke beech raaste me khoya.

## Agla sawaal

**Server ne kya padha?** Route me ek line, `console.log(req.body)`, `undefined` print karti hai. Baat ye nahi ki naam kam hai: body hai hi nahi.

**Body kaun padhta hai?** `server.js` me `express.json()`. Wahi line desk ke tablet ke liye chalti hai, to dono requests milao, headers bhi:

```
tablet    content-type: application/json
page      content-type: text/plain;charset=UTF-8
```

Words wahi hain, label wahi nahi. `JSON.stringify` ek text banata hai, aur text ke liye browser `text/plain` likhta hai. `express.json()` sirf wahi kholta hai jis par JSON ka label ho, aur baaki ko bina kuch kahe chhod deta hai. Phir `req.body ?? {}` "kuch padha nahi gaya" ko "kuch likha nahi gaya" bana deta hai, aur inkaar aisa lagta hai jaise galti father ki ho.

**Ab Leena ki places.** Page wahi dikhata hai jo use milta hai, aur server sach me `"left":null` bhejta hai. JSON me `NaN` ke liye koi word nahi, wo `null` likhta hai. Yaani koi hisaab bigda: `settings.places - taken`. Settings print karo:

```
{ phone: '98220 41170', places: NaN }
```

Phone hai aur places nahi. `lib/settings.js` `DEMO_PLACES` maangta hai, aur `settings.txt` me `PLACES_PER_DEMO` hai. Jo setting hai hi nahi wo `undefined` hai, `Number(undefined)` `NaN` hai, aur `NaN === 0` false hai, aaj bhi aur sauvein bachche ke liye bhi. Isliye class kabhi full nahi hui.

## Theek kaise kiya

`public/demos.js` me request ko uska label milta hai:

```js
headers: { "content-type": "application/json" },
```

Aur `lib/settings.js` wahi naam use karta hai jo office karta hai:

```js
places: Number(process.env.PLACES_PER_DEMO),
```

Server ko `text/plain` ko JSON ki tarah padhna sikhana bhi chalta hai. Hum page theek karte hain, kyunki galat baat page ne hi kahi thi.

## Jo repair sirf sahi lagte hain

- **`process.env.DEMO_PLACES ?? 4`.** Chaar chairs, chaar places, sab theek. Jab tak office bada room lekar 12 set nahi karta, aur kuch badalta nahi.
- **Form bhejna aur form padhna.** Page chal gaya, aur ab tablet ko "Name and phone are needed" milta hai.
- **Inkaar hata dena.** Sana ke father ko achhi khabar dikhti hai, aur database me bina naam aur phone ki request padi hai.
- **Hisaab ke peeche `|| 0`.** Ab `null` nahi dikhta: har class `Full` hai.

## Agli baar jaldi kaise dikhe

Settings ko start par ek baar check karo, aur "PLACES_PER_DEMO is not set" jaise sentence ke saath ruk jao. Jo server start hi na ho wo ek minute me dikh jaata hai, `NaN` saat bachchon ke baad. Aur galat request me body ke saath headers bhi dekho.

Ek baat ab bhi khuli hai: do parents jo aakhri place ek hi pal me lete hain. Wo apni alag kahani hai, "One seat, two confirmations".

[[code-tabs]]
