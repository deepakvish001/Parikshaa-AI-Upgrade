**Function `report FILE RATE` likho** jo ek mess register ki summary de aur status return kare.

File ki pehli line block ka title hai; baaki har line ek student ka naam, har plate ke liye ek. `RATE` ek plate ka daam hai (rupees). File names mein spaces ho sakte hain.

- `FILE` naam ki file nahi: `FILE: missing` print karo, `2` return karo.
- Sirf title hai: `T: no plates` print karo, `1` return karo.
- Warna `T: P plates, Rs R, first F, last L` print karo, `0` return karo.

`T` title hai jisme small letters capital bane. `P` plates ki ginti, `R` hai `P` guna `RATE`, `F` pehla naam, `L` aakhri. Titles, naam aur file names ka har space rakho, `*` ko `*` hi rakho. `P` 1 ho tab bhi `plates` likho.

Warden ki poochhi har file ke liye script `report` call karti hai, phir batati hai ki kitni calls ne 0, 1 aur 2 return kiya.
