## Idea

Field galti hone se pehle hi madad kar sakta hai. Wo sahi keypad khol sakta hai, jo phone ko pehle se pata hai wo suggest kar sakta hai, aur sahi length par ruk sakta hai. Har kaam ek attribute karta hai, aur har attribute ka apna alag kaam hai.

## Kadam-kadam

**1. Batao ki field kis baare me hai.** `autocomplete` me HTML standard ki pakki list ka ek shabd aata hai. Usse browser jaan leta hai ki kaunsi save ki hui value yahan sahi hai:

```html
<input id="student" name="student" type="text" autocomplete="name" required>
<input id="mobile" name="mobile" type="tel" autocomplete="tel" required>
```

Shabd usi list ka hona chahiye. `phone` ya `mobile` ka browser ke liye koi matlab nahi hai.

**2. Socho ki code kya hai.** Wo digits se bana hai, par use koi jodta nahi. Wo roll number ki tarah ek text hai. `type="number"` wale field me up arrow key `004812` ko `4813` bana deti hai. Aisa field `minlength` aur `maxlength` ko bhi nahi maanta. Isliye type `text` hai:

```html
<input id="code" name="code" type="text" inputmode="numeric"
       minlength="6" maxlength="6" autocomplete="one-time-code" required>
```

**3. Keypad maango.** `inputmode="numeric"` sirf screen wala keyboard badalta hai. Wo kuch jaanchta nahi: laptop par letters ab bhi type ho sakte hain.

**4. Dono lengths rakho.** `maxlength` 6 characters ke baad typing rok deta hai. `minlength` baad me kaam karta hai: form bhejte waqt 4 characters ka code ruk jaata hai. Khaali field `minlength` se pass ho jaata hai, isliye `required` phir bhi chahiye.

**5. Note ki seema rakho.** `maxlength` `<textarea>` par bhi isi tarah kaam karta hai.

## Aam galtiyan

- **Code, PIN ya phone number ke liye `type="number"`.** Ise sirf ginti ya raqam ke liye lo: aisi cheez jisme aap ek jod sako.
- **Sirf `maxlength`.** Tab `4812` desk tak pahunch jaata hai, aur parcel kisi ko nahi milta.
- **`autocomplete` me apna banaya hua shabd.** Page koi error nahi dikhata, par phone sahi value suggest nahi kar paata.
- **`inputmode` ko rule samajhna.** Wo typing me madad karta hai, rokta kuch nahi.

Dono lengths sirf wahi dekhti hain jo insaan type karta ya badalta hai. Jo value shuru se HTML me likhi ho, use ye nahi jaanchti.

## Poora solution

[[code-tabs]]
