Har hostel block raat ke mess ka register rakhta hai: ek file jiski pehli line block ka title hai aur baaki lines students ke naam, har plate ke liye ek line. File names mein spaces ho sakte hain.

**Function `report FILE RATE` likho.** `RATE` ek plate ka daam hai, rupees mein.

- `FILE` naam ki file nahi hai: `FILE: missing` print karo aur `2` return karo.
- Register mein sirf title hai: `T: no plates` print karo aur `1` return karo.
- Warna `T: P plates, Rs R, first F, last L` print karo aur `0` return karo.

`T` wo title hai jisme small letters capital ban gaye. `P` plates ki ginti hai, `R` hai `P` guna `RATE`, `F` pehla naam aur `L` aakhri naam. Titles, naam aur file names ka har space rakho, aur `*` ko `*` hi rakho. `P` 1 ho tab bhi `plates` likho.

Warden jis jis file ke baare mein poochta hai, script uske liye `report` call karti hai. Ant mein wo batati hai ki kitni calls ne 0, 1 aur 2 return kiya.
