Mess counter par har student apna naam bolta hai. Do commands tumhare liye taiyaar hain:

- `resident NAME` succeed karta hai (status 0) jab `NAME` hostel mein rehta hai, warna fail,
- `paid NAME` succeed karta hai jab `NAME` fees bharne walon ki list mein hai, warna fail.

Dono kuch print nahi karte. Paid list purani hai: usme hostel chhod chuke students ke naam bhi ho sakte hain.

**Function `serve NAME` likho.** Wo ek line print karta hai aur ek status return karta hai:

- resident nahi hai: `NAME: not a resident` print karo, `2` return karo,
- resident hai par fees nahi bhari: `NAME: pay first` print karo, `1` return karo,
- resident hai aur fees bhari hai: `NAME: served` print karo, `0` return karo.

Script har student ke liye `serve` ek baar call karti hai. Har call ke baad wo tumhare status ke saath `code: C` print karti hai. Ant mein wo `plates: P` print karti hai, yaani kitni calls ne `0` return kiya. Naam mein spaces ho sakte hain.
