## Samasya

**Har rider ke status pings ko spells me jodo, jinka start, end aur duration ho.**

## Samasya samjho

Safai pehle aati hai. NULL pings koi khabar nahi dete, aur ek hi pal ki do rows comparison se pehle ek banani padti hain, warna aise spells ban jaate hain jo kabhi hue hi nahi.

> **Note:** Spell ka end uski apni aakhri row nahi hai. Wo agle spell ka start hai.

## Hal tak pahuncho

09:00 par online, 09:05 par online, 09:10 par busy aur 09:40 par online lo. **Kyun ye example?** Isme ek repeat hai jise judna chahiye, aur ek status jo wapas aata hai, jise nahi judna chahiye. `GROUP BY status` dono online hisson ko chipka deta.

`LAG` se har row ko uske pehle wali row se compare karo. Sirf wo rows rakho jahan status badla, pehli row bhi, jahan `LAG` NULL hota hai aur `IS NOT` phir bhi true deta hai. Ab har bachi row ek spell hai: online 09:00, busy 09:10, online 09:40. In rows par `LEAD` end deta hai.

## Code likho

Har rider aur pal ke andar rows ko `log_id` descending se rank karo aur rank 1 rakho. Phir `LAG`, filter, phir `ROW_NUMBER` aur `LEAD`. Har window ko rider se partition karo.

[[code-tabs]]

## Jaancho aur seekho

Late uploads, do same status ke beech NULL ping, aur aadhi raat paar karta spell test karo. Seconds ko 60 se integer me divide karne par neeche round hota hai. **Time complexity:** window sorts, `N` rows ke liye `O(N log N)`.
