**`pin-desk-test.js` poora karo, `pin-desk.js` jo deta aur mana karta hai uske tests ke saath.** Ye pin code lekar branch dhoondhta hai; diya hua aur sahi hai, aur dono functions text lete hain.

**`cleanPin(text)`** saare spaces hata kar pin code deta hai: `"462 001"` ban jaata hai `"462001"`. Pin code chhe digits ka hota hai, aur pehla `0` nahi hota. Kisi aur text par function ek error **throw** karta hai jiska `code` `"BAD_PIN"` hai.

**`findBranch(text)`** register me dekhta hai, jisme thoda waqt lagta hai, isliye wo **promise** deta hai:

| Text | Promise ka kya hota hai |
|---|---|
| `"462001"` | `"New Market"` par resolve |
| `"452001"` | `"Rajwada"` par resolve |
| koi aur sahi pin code, jaise `"781001"` | reject, `code` `"NO_BRANCH"` hai |
| jo pin code nahi hai, jaise `"46200"` | reject, `code` `"BAD_PIN"` hai |

`code` pakka hai. Error ka **message** aur **class** pakka nahi: wo kisi bhi din badal sakte hain.

**`pin-desk-test.js` poora karo.** Ek test pehle se hai. `cleanPin` ke inkaar ke liye, aur `findBranch` jo deta hai aur jise mana karta hai uske liye tests jodo. Test ek `async` function bhi ho sakta hai.

**Tumhare tests kaise jaanche jaate hain.** Ye rules maanne wale har `pin-desk.js` ke saath wo green hone chahiye. Ek bug wali har copy ke saath, jaise jab `cleanPin` galat text par `null` de, kam se kam ek test red hona chahiye.
