## Id jo safar karti hai

`cancelBooking.bind(null, booking.id)` ek naya function banata hai jiske paas pehla argument pehle se hai. Har row ko apna milta hai. Id form ke saath browser tak jaati hai aur click ke saath wapas aati hai. Is raaste me wo kisi aur ke haath me hoti hai. `bind` value bhejne ka saaf tareeka hai, taala nahi. Hidden field ke liye bhi yahi sach hai.

## Action ek address hai

Har server action bahar se ek seedhe `POST` se call ho sakta hai, tumhare page ke bina. "Button to sirf unki apni rows par hai" page ki baat hai, action ki nahi. Isliye har action teen sawaal phir se poochhta hai:

1. **Kaun poochh raha hai?** Session se, form se kabhi nahi.
2. **Kya ye unki hai?** Id se booking dhoondho aur uska maalik milao.
3. **Kya ye abhi ho sakta hai?** Jo booking ho chuki wo rehti hai.

`/old-link` action ko kisi bhi number ke saath call karta hai, jaise koi anjaan insaan kar sakta hai. Doosre sawaal ke bina, jo bhi enter kar chuka wo sabki booking cancel kar sakta hai. Web applications me ye sabse aam chhed hai, kyunki jab tak log sirf buttons dabate hain, kuch galat nahi dikhta.

[[code-tabs]]

## Anjaan insaan se kya kahein

Yahan chupchaap kuch nahi hota. Message bhejo to "tumhari nahi" aur "hai hi nahi" ke liye ek hi bhejo. Warna numbers try karke doosron ki bookings ke numbers pata chal sakte hain.
