## Samasya

**Har meter aur month ke liye wo entry dhoondo jisne total ko pehli baar 200 units tak pahunchaya.**

## Samasya samjho

Total har month me naye sire se shuru hota hai. `>= 200` chalta hai, isliye theek 200 par pahunchna kaafi hai. Correction negative hote hain, isliye total gir kar phir chadh sakta hai.

> **Note:** "Pehli" matlab `(used_on, entry_id)` order me pehli. Do entries ki date same ho sakti hai.

## Hal tak pahuncho

**Kyun ye example?** Meter 170 par hai aur ek hi date par 40 aur 25 ki do entries hain. Limit pehli wali se poori hoti hai, 210 par, 235 par nahi.

Do step me kaam karo. Pehla step har entry ko ab tak ka total deta hai. Dusra step wo entries rakhta hai jinka total kam se kam 200 hai aur har meter aur month me unhe number deta hai; number 1 answer hai. Window ka result usi query ke `WHERE` me use nahi ho sakta, isliye `WITH` se steps alag karte hain.

> **Note:** "Pehle neeche tha, ab limit par ya upar" wali condition correction ke baad do baar match ho sakti hai. Pehla hit lene me ye dikkat nahi.

## Code likho

Pehla tab yahi do step follow karta hai. Dusra self-join se total banata hai aur baad wale hits ko `NOT EXISTS` se hata deta hai.

[[code-tabs]]

## Jaancho aur seekho

Ek meter ka total 90, 170, 210, 235, 295 chalta hai. Kam se kam 200 wala pehla total 210 hai. Jo meter 180 par rukta hai wo kabhi nahi aata.

**Time complexity:** window solution do baar sort karta hai, `O(N log N)`. Self-join ek meter ki ek month ki entries ke square ke saath badhta hai.

Common galtiyan: `>` lagana, partition me month bhool jaana, aur sirf date se order karna.
