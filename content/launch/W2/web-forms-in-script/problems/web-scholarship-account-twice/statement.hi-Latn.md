**`script.js` likho** taaki `#bank-form` tabhi jaaye jab dono account numbers same hon. Browser ki jaanch (`required`, `pattern`) chalu rehti hai. Tumhara hissa `#account` vs `#again`.

**Dono me se kisi ke har change par:**

| Fields | `#state` | Browser ke liye `#again` |
|---|---|---|
| Ek ya dono khaali | `Write the number in both fields` | tumhara message nahi |
| Alag | `The two account numbers are not the same` | **invalid**, yahi text message |
| Same | `Both numbers are the same` | tumhara message nahi |

Tumhara message laga ho to browser khud bhejne se mana karta hai. Khaali `#again` ko `required` hi rokta hai.

**Same** matlab digit-by-digit wahi: `0012345678901` `12345678901` nahi. Number 18 digits tak, aakhri digit bhi ginta hai.

**Send par** page reload nahi, `#saved` `Account ending 4321 saved`, aakhri chaar digits. Kisi field ka agla change use khaali kare.

**Example.** `#account` me ek digit galat, `#again` sahi. `#account` sudhaaro, form ja sakta hai. (Scholarship ₹12,000 ki hai.)
