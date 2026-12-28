## Lambi umar, aur use khatam karne ka raasta

Time ke baare me kuch na kaho, to `"use cache"` jawab ko 15 minute rakhta hai. `cacheLife("max")` use 30 din kar deta hai. Ye tabhi safe hai jab koi site ko har badlav batata ho. Isliye dono saath chalte hain: lambi umar, aur labels.

## Rakhe hue jawabon par labels

Rakhe hue function ke andar `cacheTag("camp:nashik")` uske jawab par label lagata hai. Label ka key se koi lena-dena nahi. Wo baad ke liye pakad hai: `revalidateTag("camp:nashik", …)` is label wala har jawab dhoondh leta hai, wo kisi bhi page par use hota ho.

Har rakhe hue jawab ke liye poochho ki **kaunse badlav use galat banate hain**. Nashik ke page ko sirf Nashik ka badlav, isliye use apna label milta hai. List ko kisi bhi camp ka badlav, isliye uska label har call me liya jaata hai. Sabke liye ek label ho to bhi site sahi rehti hai, par har chhote badlav par office se har camp ke liye sawaal hota hai.

## Kitna purana chalega?

Doosra argument batata hai ki purana jawab abhi kitni der aur dikh sakta hai.

- **`"max"`**: use purana mark karo, par dete raho. Agle visitor ko wo turant milta hai, aur wahi visit naya laane ka kaam shuru karti hai. Koi nahi rukta. Ise stale-while-revalidate kehte hain, aur zyadatar badlavon ke liye yahi sahi hai.
- **`{ expire: 0 }`**: use phir mat dikhao. Agla visitor office ka intezaar karta hai aur wahi dekhta hai jo sach hai. Ye un badlavon ke liye hai jinse log galat jagah pahunch jaate.

Call khud kuch nahi laati. Ye kaam agli visit karti hai.

Server action me `updateTag(tag)` bhi hai, us insaan ke liye jise apna badlav dikhna hi chahiye. Is tarah ka route handler use nahi kar sakta.

[[code-tabs]]

## Live jaane se pehle

`/api/changed` ko koi bhi call kar sakta hai. Asli site kuch karne se pehle ek secret check karti hai jo sirf office ko pata hai.
