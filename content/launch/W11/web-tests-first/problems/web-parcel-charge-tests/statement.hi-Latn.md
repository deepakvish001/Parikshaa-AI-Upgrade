Nashik ke courier counter par Sunita parcel ko taraazu par rakhti hai aur `charge.js` use price batata hai. Ye file badalne se pehle office ko **tests** chahiye: ek chhota program jo code ko call karke bataye ki har jawab sahi hai ya nahi.

`charge.js` diya hua hai aur sahi hai. `parcelCharge(grams)` poore grams me weight leta hai aur rupaye me price deta hai, ek number:

| Weight | Price |
|---|---|
| 500 g tak | `40` |
| 500 g se zyada, 2000 g tak | `75` |
| 2000 g se zyada | `120` |

**`charge-test.js` poora karo.** Pehli row ka test pehle se likha hai. **Baaki do rows ke liye ek-ek test** likho, usi form me:

- `test("…", () => { … })` me ek test hota hai. Uska naam batata hai ki kya hona chahiye.
- Andar teen kadam: jo andar jaayega use **prepare** karo, ek call **do** karo, jawab ko **compare** karo.
- `assert.equal(charge, 40)` dono same hon to chup rehta hai. Alag hon to test fail ho jaata hai.

Run dabao. Sahi code ke saath har test green hota hai, aur program exit code `0` se khatam hota hai. Ek bhi test red ho to kuch aur.

**Tumhare tests kaise jaanche jaate hain.** Pehle wo sahi `charge.js` ke saath chalte hain, tab sab green hona chahiye. Phir uski **ek-ek galti** wali copies ke saath, jaise 1500 g ka parcel `40` me. Wahan kam se kam ek test red hona chahiye. Row ke andar ka koi bhi weight chalega.
