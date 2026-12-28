Craft post counter par teen chhoti dukaanon ke parcel rakhe hain, aur har parcel ka tag uski haalat batata hai. Kuch sellers apne tags ka rang bhejte hain, kuch nahi. **`style.css` me tags ke rang likho.** HTML aur `page.css` pakke hain.

- Seller rang ko `--tag` me deta hai. Wo khud `.tag` par hota hai, uske `.parcel` par ya poori `.shop` par; sabse paas wala maana jaata hai. Tag ke shabd yahi rang lete hain.
- Jahan koi `--tag` nahi diya, wahan shabd `#4b5563` hain, har label par, halka ho ya gehra.
- Parcel 203 kehta hai `--tag: initial`. Isse uski dukaan ka rang wapas hat jaata hai, isliye uske shabd bhi `#4b5563` hain.
- `.returned` parcel ke shabd red hain, `#a61b1b`, seller ne chahe jo likha ho. `page.css` ye pehle se karta hai; use jeetne do.
- Har tag par teen aur cheezein shabdon ke hi rang ki hain: border, `.dot` ka background aur `svg` ki lines (`stroke`).

Tag ka kaagaz, `#fffdf8`, aur uske size waise hi rehte hain.

**Example:** parcel 208 ke tag par `--tag: #9a4300` hai, isliye shabd, border, dot aur icon sab `#9a4300` hain. Parcel 204 par kuch nahi hai, isliye chaaron `#4b5563` hain.
