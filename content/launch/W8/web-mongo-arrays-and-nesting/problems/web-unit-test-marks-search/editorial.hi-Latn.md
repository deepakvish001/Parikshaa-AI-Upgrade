## Idea

Yahan do sawaal hain, aur `find` me dono ki apni jagah hai:

1. **Kaunse students?** Filter. Saari conditions **ek hi row** par sach honi chahiye: `$elemMatch`.
2. **Har ek ka kaunsa hissa?** Projection. `"tests.$": 1` ka matlab hai: list me se sirf wo element jo filter ko mila.

[[code-tabs]]

## Conditions saath kyun rehni chahiye

`{ "tests.subject": "Maths", "tests.marks": { $gte: 30 } }` do alag baatein poochta hai: kya Maths ki koi row hai, aur kya 30 ya zyada wali koi row hai? Yusuf Merchant ke paas dono hain, Maths me 18 aur Science me 44, isliye galti se mil jaate hain. `$elemMatch` aisi ek hi row maangta hai jo Maths ki ho **aur** jisme utne marks hon.

Yahi baat `came` par bhi lagu hai. `$elemMatch` ke bahar wo sirf itna kehta hai ki student kisi na kisi test me aaya.

## Sirf wahi row jo chahiye

Projection ke bina poori list aati hai, aur page ko uska zyadatar hissa phenkna padta hai. Do achhe tareeke hain:

- `"tests.$": 1` wo pehla element deta hai jo filter ko mila. Iske liye filter sahi hona chahiye, aur list ki conditions ek hi `$elemMatch` me.
- Projection me `tests: { $elemMatch: { subject } }` apni alag condition se element chunta hai. Yahan ye chalta hai kyunki har subject ek hi baar hai.

Dono zyada se zyada **ek** element dete hain. Kai chahiye hon, to aggregation me `$filter` sahi auzaar hai.

## Aam galtiyan

- **Projection jo sirf marks poochta hai**, jaise `tests: { $elemMatch: { marks: { $gte: n } } }`. Wo aise marks wali pehli row le leta hai, aur Physics ke page par wo Chemistry ki ho sakti hai.
- **`name` bhool jaana.** Projection ek baar bata de ki use kya chahiye, to `_id` ke alawa baaki kuch nahi aata.
