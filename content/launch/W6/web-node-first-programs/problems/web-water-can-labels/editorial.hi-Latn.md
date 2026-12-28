## Idea

Error message shor jaisa lagta hai, par galti tak ka sabse chhota raasta wahi hai. Wo do sawaalon ka jawab deta hai: **kya** hua, us line me jisme error ka naam hai, aur **kahan**, uske neeche ki lines me. Koi bhi code padhne se pehle inhe padho.

## Trace ke peeche chalo

**1. Pehli baar chalaya.** Node kehta hai `document is not defined`. Trace ki sabse upar wali line me hi hamari ek file ka naam hai:

```
ReferenceError: document is not defined
    at heading (file:///home/office/heading.js:3:3)
    at file:///home/office/labels.js:5:13
```

`heading.js` ki line 3 text ko browser ke tab me daalti hai. Program ka koi tab nahi hota, to is line ka koi kaam nahi bacha. Use hata do. (Neeche `node:internal` wali lines Node ki apni hain; unhe chhod do.) Function apna text ab bhi return karta hai, aur `labels.js` ko bas wahi chahiye.

**2. Doosri baar chalaya.** Ab heading aa gayi, yaani hum aage badhe. Naya error ek `TypeError` hai: program ne `null` ka `split` padhne ki koshish ki. Trace `cards.js` ki line 3 batata hai, phir `Array.map`, jisne har room ke liye hamara function chalaya. Line har room ke liye wahi hai, to farq data me hi hoga. `rooms.js` me room D-3 ka koi student nahi hai.

**3. Wahi theek karo jo rule kehta hai.** Rule do cases ki baat karta hai, `null` aur field ka na hona. Ek hi sawaal dono ko sambhal leta hai:

```js
const who = room.student ? room.student.split(" ")[0] : "Empty room";
```

## Aam galtiyan

- **Rule se zyada message par bharosa.** Message ne `null` kaha, kyunki wo room pehle aaya. Jis room me field hi nahi, wo `undefined` deta hai, aur `=== null` use chhod deta hai.
- **Sirf crash ko hata dena.** `room.student?.split(" ")[0]` se program chal jaata hai, aur label par `undefined` print karta hai. Chupchaap galat hona, shor karke galat hone se bura hai.
- **Mushkil wale rooms ko nikaal dena.** Can to wahin rakha hai, aur use label chahiye.

Kaam par zyada tar errors aise hi milte hain: log me ek trace, us code se jo tumne nahi likha. Aadat wahi hai: error ka naam, apni pehli file, phir data.

## Poora solution

[[code-tabs]]
