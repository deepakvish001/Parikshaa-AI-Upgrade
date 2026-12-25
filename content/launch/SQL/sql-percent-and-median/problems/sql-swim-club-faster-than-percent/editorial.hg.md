## Samasya

**Har timed swimmer ke liye batao ki age group ke baaki kitne percent swimmers usse dheeme the.**

## Samasya samjho

Ginti sirf strictly slower rivals ki hai, total group ke baaki sab log hain, aur har swimmer apne best time ke saath ek hi baar aata hai.

> **Note:** "X% ko haraya" wale number ke dono hisse tay karo: haara hua kise maanenge, aur tum khud total me ho ya nahi.

## Hal tak pahuncho

**Kyun ye example?** Paanch swimmers aur koi dead heat nahi, to steps 100, 75, 50, 25 aur 0 bante hain, haath se check karna aasaan.

Group ko **sabse dheeme se sabse tez** sort karo. Tab `RANK() - 1` tumse strictly pehle wali rows ki ginti hai, yaani theek dheeme swimmers. Barabar wale ek hi rank paate hain, to koi ek doosre ko nahi ginta.

Ulta sort karke `n - rank` loge to apne barabar walon ko bhi haara hua gin loge.

## Code likho

Pehle har swimmer ka ek best time nikalo. `n - 1` se divide karo, `NULLIF` me lapetkar, taaki akela swimmer zero se divide hone ke bajaye NULL paaye. Ye ulte order par `PERCENT_RANK` jaisa hi number hai, par `PERCENT_RANK` akele swimmer ko 0 deta hai. Doosra tab self-join se dheeme rivals ginta hai.

[[code-tabs]]

## Jaancho aur seekho

Jaancho: dead heats, sab barabar (sabko 0.0), ek wala group, ek se zyada swims aur disqualification.

**Time complexity:** grouping aur har group ka sort, `O(N log N)`; self-join group size me quadratic hai.

**Common mistakes:** `DENSE_RANK`, jo tie ke baad jagah nahi chhodta, aur swimmers ki jagah swims ko rank dena.
