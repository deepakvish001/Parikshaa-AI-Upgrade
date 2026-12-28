Pichhle saal ₹12,000 ki scholarship ek ajnabi ke paas chali gayi, sirf ek galat digit ki wajah se. Isliye form ab account number do baar poochhta hai. **`script.js` likho** taaki form `#bank-form` tabhi bheja ja sake jab dono number ek jaise hon.

Browser ki apni jaanch (`required`, `pattern`) chalu rehti hai. Tumhara hissa hai `#account` ko `#again` se milana.

**Dono me se kisi bhi field ke har badlaav par:**

| Dono fields | `#state` kehta hai | Browser ke liye `#again` |
|---|---|---|
| Ek ya dono khaali | `Write the number in both fields` | tumhara koi message nahi |
| Alag | `The two account numbers are not the same` | **valid nahi**, aur yahi text uska message hai |
| Ek jaise | `Both numbers are the same` | tumhara koi message nahi |

Jab tak tumhara message laga hai, browser khud form bhejne se mana karta hai. Khaali `#again` ko akela `required` hi rok deta hai.

**Ek jaise** ka matlab hai wahi digits, ek-ek karke: `0012345678901` aur `12345678901` alag hain. Number 18 digits tak lambe ho sakte hain, aur aakhri digit bhi gina jaata hai.

**Form bhejne par** page dobara load nahi hota, aur `#saved` kehta hai `Account ending 4321 saved`, aakhri chaar digits ke saath. Dono me se kisi field ka agla badlaav use khaali kar deta hai.

**Example.** `#account` me ek digit galat hai aur `#again` sahi hai. Insaan `#account` sudhaarta hai, aur form bheja ja sakta hai.
