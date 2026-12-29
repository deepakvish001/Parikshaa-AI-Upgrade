**`floorBlock(block, addresses)` likho: `10.4.6.77/26` jaise network block ka pehla aur aakhri address aur size nikaalo, aur batao ki diye addresses me se kaunse usme hain.**

IPv4 address 0 se 255 tak ke chaar numbers hain, dots se jude hue. Har number 8 bits ka hai, isliye ek ke baad ek likhne par **32 bits** bante hain, pehla number sabse left mein.

Block `a.b.c.d/p` mein har wo address hai jiske **pehle `p` bits** (left se) `a.b.c.d` ke jaise hain. Baaki `32 - p` bits kuch bhi ho sakte hain. Likha hua address block ka koi bhi address ho sakta hai, zaroori nahi ki pehla ho. `p = 32` par block sirf wahi ek address hai, aur `p = 0` par saare addresses.

`block` ek text hai aur `addresses` address texts ka array. Ek object return karo jisme chaar fields hon:

- `first`: block ka sabse chhota address, dots wala text,
- `last`: uska sabse bada address, dots wala text,
- `size`: block mein kitne addresses hain, ek number,
- `inside`: `addresses` ke har ek ke liye, kram se, `true` ya `false` ka array: kya wo block mein hai?

Chhota aur bada matlab 32 bits ko ek number maan kar. Block ka har address gino, pehla aur aakhri bhi. (Asli networks mein ye do aksar khaas kaam ke liye rakhe jaate hain, par hote block ke hi hain.)

Function ke aas paas ka program input padhta hai aur print karta hai.
