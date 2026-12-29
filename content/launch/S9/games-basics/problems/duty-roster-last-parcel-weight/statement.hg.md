`n` parcels hain jinke weights `w` hain. Unme se `n - 1` ek-ek karke bheje jaate hain, ek roster ke hisaab se: `n - 1` letters ki ek string. Har step par agle letter wala player bache hue me se koi ek parcel chun kar bhej deta hai.

Player `H` chahta hai ki aakhir me bacha parcel jitna ho sake utna bhaari ho. Player `L` chahta hai ki wo jitna ho sake utna halka ho. Dono poora roster jaante hain aur apna best khelte hain.

Kaam shuru hone se **pehle** tum kuch `L` letters ko `H` me badal sakte ho. **`q` targets `W` me se har ek ke liye batao ki kam se kam kitne letters badlein taaki bacha parcel pakka kam se kam `W` wazan ka ho.** Agar kitne bhi badlav kaafi nahi, to jawab `-1` hai. Targets ek doosre se alag hain.

Function `flipsNeeded(weights, roster, targets)` likho (Python aur C me: `flips_needed`).
