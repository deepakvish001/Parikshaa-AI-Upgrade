## Idea

Jo ginti har minute par naye sire se shuru hoti hai, use nahi pata ki ek pal pehle kya hua. **Sliding window** har request par doosra sawaal poochta hai: abhi se dekho to kitni copies 60 seconds se kam purani hain? Ek number iska jawab nahi de sakta. Isliye copies ke **time** rakho, har caller ka ek chhota log.

## Ek-ek kadam

**1. Purane hatao, phir gino.**

```js
const times = (copies.get(req.caller) ?? []).filter((t) => t + WINDOW > time);
```

Theek 60 seconds par `t + WINDOW` aur `time` barabar hote hain, to wo copy bahar. Ye kinara zaroori hai: `Retry-After` ne jitna kaha utna rukne wale ko andar aana hi chahiye.

**2. Mana karo, ya likh lo.** List me paanch time hain to `429` do aur kuch mat likho. Jo request nikalti hai sirf wahi apna time jodti hai. Isliye list me 5 se zyada number kabhi nahi hote, koi chahe jitni baar pooche.

**3. Kab wapas aana hai.** Time kram me hain, sabse purana pehle. Agli jagah tab khaali hoti hai jab `times[0]` 60 seconds purana ho jaaye:

```js
const wait = times[0] + WINDOW - time;
```

**4. Chup callers ko hatao.** Har naya caller `Map` me ek entry jodta hai. Jahan callers poore internet ke addresses hon, wahan ye memory leak hai jise ajnabi log bhar sakte hain. Timer nahi chahiye: minute me ek baar, jo request pehle aaye wo `Map` me ghoomti hai aur har us caller ko hatati hai jiski **sabse nayi** copy bhi purani ho chuki hai. Har request par karna bhi chalega, par har baar poora chakkar lagega.

**5. Beech me gap nahi.** Dekhne aur likhne ke beech koi `await` nahi hai. Isliye ek hi pal ki nau requests ek ke baad ek sambhali jaati hain, aur paanch nikalti hain.

## Iski keemat

Fixed minute ek caller ke do number rakhta hai, ye 5 tak time rakhta hai. Limit 5 ho to ye kuch nahi; ek ghante me 10,000 ho to bahut hai. Tab log do ginti rakhte hain, is minute ki aur pichle ki, aur dono se achha andaza lagate hain, ya phir bucket lete hain, jo agla problem hai.

## Aam galtiyan

- **Mana hui requests bhi likh lena.** Tab har das second me poochne wala program hamesha ke liye bahar reh jaata hai. Kuch services yahi chahti hain; yahan ye vaada nahi tha.
- **Filter me `>=`.** Caller theek time par aata hai aur mana ho jaata hai.
- **Minute me ek baar `copies.clear()`.** Memory saaf, par kaam me lage callers ko paanch nayi copies mil jaati hain: fixed minute laut aaya.
- **`Retry-After` sabse nayi copy se nikalna.** Pehli jagah sabse purani ke saath khaali hoti hai.

## Poora solution

[[code-tabs]]
