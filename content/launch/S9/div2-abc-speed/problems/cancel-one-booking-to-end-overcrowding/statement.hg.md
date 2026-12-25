Ek special train station `1` se `n` tak kram me jaati hai. Leg `s` station `s` se station `s + 1` tak ka safar hai. Har leg par `c` seats hain.

`m` group bookings hain. Booking `i` ke `people[i]` passengers station `from[i]` se station `to[i]` tak jaate hain. Kisi leg par `c` se zyada passengers hon to wo **overcrowded** hai.

Station master **theek ek** booking cancel kar sakta hai, taaki koi leg overcrowded na rahe.

**Cancel karne wali booking ka number print karo: jo jo kaam karti hain unme sabse kam passengers wali.** Do me passengers barabar hon to chhota number lo. Agar shuru se hi koi leg overcrowded nahi to `0` print karo, aur koi ek booking kaam na kare to `-1`.

Function `bookingToCancel(n, c, from, to, people)` likho (Python aur C me: `booking_to_cancel`; Python me pehle array ka naam `frm` hai) jo ye number lautaye.
