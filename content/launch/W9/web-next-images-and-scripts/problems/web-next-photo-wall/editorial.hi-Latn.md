## Box tay karta hai, picture nahi

Width aur height ke bina bhi `Image` use ho sakta hai: `fill` ke saath wo apne parent ka size le leta hai. Iske liye use `position: absolute` milta hai, aur absolute element sabse paas ka positioned parent dhoondhta hai. Box ko `position: relative` chahiye.

Ise chhod do to koi error nahi aata. Chhe pictures box se bahar, list se bahar, seedhe page tak pahunch jaati hain, aur poori screen par ek doosre ke upar pad jaati hain. Aksar sirf aakhri dikhti hai, aur log galti list me dhoondhne lagte hain.

## Kati hui ya poori

Jo picture box ko bharti hai wo box ke shape me kheench di jaati hai, jab tak `object-fit` kuch aur na kahe. `cover` shape bachata hai aur jo zyada hai use kaat deta hai: photo ke liye sahi. `contain` shape bachata hai aur sab dikhata hai: poster ke liye sahi, jahan kaatne se din ya jagah hi gayab ho jaati. Kind data me likha hai, isliye class bhi data se aati hai.

## Variable wahin padha jaata hai jahan use hota hai

`--headline` ko value ek baar milti hai, `:root` par. `h2 { font-family: var(--headline); }` jaisa rule use **heading par** maangta hai. Big screen ke andar sabse paas ki value us block ki hai, isliye uski headings bina kisi alag rule ke badal jaati hain.

Trap hai `:root` par ek kadam aur, jaise `--title-font: var(--headline)`. Wo root par hi, ek baar nikal jaata hai, aur neeche bani banayi Georgia pahunchti hai. Block `--headline` badalta hai, par use ab koi maangta hi nahi.

[[code-tabs]]

Kaam par photos badi JPG files hoti hain. Tab `fill` ke saath `sizes` bhi aata hai, jo browser ko batata hai ki box kitna chauda hai, taaki chhote box ke liye chhoti copy aaye.
