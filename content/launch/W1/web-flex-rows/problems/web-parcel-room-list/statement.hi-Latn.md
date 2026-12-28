Kaveri hostel ke parcel room me kuch tracking numbers phone ki width se bhi lambe hain. Wo button ko card ke bahar nahi dhakelne chahiye. **`style.css` me CSS likho.** HTML pakka hai.

Har `.parcel` me ek `.parcel-icon`, ek `.parcel-text` aur ek `.collect` button hai. Text me ek naam `.who` hai aur ek tracking number ya e-mail address `.track`.

- Teenon hisse ek row me khade hain, beech me `12px`, aur card me upar-neeche se beech me hain. Card ki padding (`12px 16px`) di hui hai.
- Icon ka box `40px` chauda aur ooncha rehta hai. Button ke shabd ek hi line me rehte hain.
- Bachi hui saari jagah `.parcel-text` leta hai, isliye har button right padding par khatam hota hai, chhote number ke baad bhi.
- `.who` aur `.track` dono ek-ek line me rehte hain. Jo text nahi samaata wo end me dots par katta hai, jo `text-overflow: ellipsis` se bante hain.
- Text tabhi katta hai jab sach me aur jagah nahi: chaude card par wo zyada dikhta hai.
- Page kabhi sideways scroll nahi karta, 320 px aur usse badi kisi bhi width par.

Jaise, 320 px par pehla card icon, `NKC-7741-0…` jaisa number aur poora button `Collect` dikhata hai. 1280 px par wahi number button se 12 px pehle tak chalta hai.
