Shaam ke chhe baje aadha Chennai bus stop par khada hota hai aur poochhta hai ki agli bus kab aayegi. Har baar hamara server bus depot se poochhta hai, jo slow hai aur kam hi calls leta hai. **`board.js` me `nextBuses(stop)` aur `forgetBus(bus)` likho**, taaki ek jawab bahut logon ke kaam aaye.

`server.js` aapke functions ko call karta hai aur `process.env.PORT` par sunta hai; `depot.js` depot hai. Dono taiyaar hain.

**`nextBuses(stop)`** wahi deta hai jo `askDepot(stop)` se mila, jaise `GET /stops/guindy/next` me:

```json
[{"bus": "45B", "minutes": 4}, {"bus": "5E", "minutes": 9}]
```

- Har stop ka jawab 20 seconds tak rakha jaata hai, `clock.js` ke `now()` se, jis pal wo aaya tab se. 19 seconds baad bhi wahi chalta hai, 20 par depot se dobara poochha jaata hai.
- **Ek hi pal me** ek stop ke baare me kitne bhi log poochhein, depot ko ek hi call jaati hai.
- `askDepot` reject ho sakta hai. Tab aapka promise bhi reject hota hai, aur jo intezaar me the un sabko `502` milta hai. Failure rakha nahi jaata: agla insaan nayi call karwata hai.

**`forgetBus(bus)`** tab call hota hai jab `POST /buses/:no/delay` depot ko deri bata chuka hai.

- **Uske baad** jo bhi poochhe, use deri dikhe, `stopsOf(bus)` ke har stop par. Baaki stops ke jawab rakhe rehte hain.
- Ye tab bhi sach rahe jab deri ki khabar aate waqt depot kisi jawab par kaam kar raha tha. Aisa jawab purana ho sakta hai: wo sirf unhe mil sakta hai jo pehle se intezaar me the.

`GET /depot` calls ginta hai. Aap `express` aur Node ke apne modules use kar sakte hain.
