## Samasya

Ek email ke kai signups ho sakte hain. Har email ka sabse accha signup rakho aur batao kitne the.

## Samasya samjho

Yahan 2 kaam mile hue hain: kaunsi rows ek hi insaan ki hain, aur unme se kaunsi bachegi. Inhe ek ke baad ek karo.

**Kyun ye example?** Asha dikhati hai ki verification umar se bada hai, Bala dikhata hai ki koi verified na ho to umar tay karti hai, aur Chitra akeli row wala group hai.

> **Note:** `TRIM` aur `LOWER` dono saath chahiye. Aakhir ka space screen par dikhta nahi par string alag bana deta hai.

## Hal tak pahuncho

Pehle step mein normalised email nikalo aur `is_verified` ko saaf 0 ya 1 banao. Bina kaam ke email wali rows yahin nikal jaati hain; `TRIM(email) <> ''` NULL ko bhi hata deta hai, kyunki NULL se comparison kabhi true nahi hota.

Phir har email ke andar rank do. Statement ke 3 rules hi `ROW_NUMBER()` ki 3 sort keys ban jaate hain, usi order mein. `signup_id` unique hai, isliye order poora tay hai aur theek ek row ko number 1 milta hai.

Sirf `GROUP BY` aur `MIN(created_at)` se ye nahi hota: wo sabse purana time deta hai, jeetne wali row nahi.

## Code likho

Pehla tab window functions se rank aur count karta hai. Doosra pehle group karta hai, phir subquery se winner laata hai.

[[code-tabs]]

## Jaancho aur seekho

Test karo: dono taraf spaces, capital letters, NULL aur khaali email, `is_verified` mein 0 ke saath NULL, ek hi second ke 2 signups aur bade id wali purani import row.

**Time complexity:** `N` signups ka ek scan aur ek sort, yaani `O(N log N)`.

> **Note:** Jab tak schema vaada na kare, id ko time ki jagah mat maano.
