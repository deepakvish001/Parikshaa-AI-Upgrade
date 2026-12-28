## Idea

Ek program me likha check sirf usi program ko bachata hai. **Validator** collection ka hota hai, isliye wo har insert aur har update ko dekhta hai, bheje chahe koi bhi. `$jsonSchema` batata hai ki sahi document kaisa hota hai, aur `collMod` ye baat us collection ko deta hai jo pehle se hai.

[[code-tabs]]

## Schema ke chaar shabd

- **`required`** un fields ki list hai jo honi hi chahiye. `properties` ke rules sirf us field ki baat karte hain jo maujood hai, isliye `required` ke bina wo entry bhi aa jaati hai jisme marks hai hi nahi.
- **`bsonType: "int"`** matlab poora number. `"number"` 35.5 ko bhi le leta. Node driver 35 ko `int` aur 35.5 ko `double` bhejta hai.
- **`minimum` aur `maximum`** me dono sire bhi shaamil hain: 0 aur 100 dono theek hain.
- **`enum`** un values ki list hai jinke alawa kuch nahi chalega.

## Kaun kya check kare

Database error 121 ke saath mana karta hai. Isse data saaf rehta hai, par teacher ke liye ye koi achha message nahi. Isliye page pehle wo dekhta hai jo teachers aksar galat likhte hain, aur field ka naam batata hai. `$jsonSchema` ek document ke do fields ko aapas me compare bhi nahi kar sakta; validator ye kaam schema ke saath `$expr` likhkar kar sakta hai, agar import ko bhi ye rule maanna ho.

Update ko waise check kiya jaata hai jaisa document badlaav ke **baad** hoga. Isiliye 90 me 20 jodna mana ho jaata hai, aur 90 hi rehta hai.

Validator purani entries ko nahi dekhta. Wo tab tak rehti hain jab tak koi unhe theek na kare.

## Aam galtiyan

- **Saare rules `checkEntry` me.** Page surakshit hai, aur import 140 save karta rehta hai.
- **Har error ke liye `422`.** Jis purani entry ka `marks` ek text hai, usme marks jodna bhi fail hota hai, par doosre code ke saath. Jise `422` milta hai wo bheji hui cheez me galti dhundhta hai, jo wahan hai hi nahi.
- **Validator ke saath `createCollection`.** Yahan wo error throw karta hai, kyunki collection pehle se hai.
