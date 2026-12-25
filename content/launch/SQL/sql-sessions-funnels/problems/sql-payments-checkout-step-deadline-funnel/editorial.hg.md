## Samasya

**Har payment method ke liye nikalo ki started checkouts me se kitna hissa chaaron steps N minutes se lambe gap ke bina paar kar sakta hai.**

## Samasya samjho

Ek step kai baar ho sakta hai. Sawal ye hai ki events ki **koi** chain chalti hai ya nahi, isliye pehle hi har step ka ek time chun lena risky hai.

> **Note:** `details` ke baad pehla `otp` lena theek lagta hai, phir bhi galat hai.

## Hal tak pahuncho

N = 10 ke saath maano details 10:02 par hai, OTP 10:05 aur 10:09 par, aur paid 10:18 par. **Kyun ye example?** Pehle OTP se payment 13 minutes door hai. Dobara bheje OTP se 9 minutes, to checkout complete hua. Isliye har step ka ek time mat rakho. **Har** reachable event rakho: step k ka event reachable hai agar step k − 1 ka koi reachable event usse zyada se zyada N minutes pehle hai.

## Code likho

Saare `start` events se shuru karo. Agle step ke window me aane wale events join karo, aur repeats multiply na hon isliye `DISTINCT` lagao. Ye teen baar karo. Phir started checkouts par gino, taaki bina completion wala method bhi 0 dikhaye. Poore seconds compare karo, aur integer division se bachne ke liye 100.0 se multiply karo.

[[code-tabs]]

## Jaancho aur seekho

Theek N ka gap, dobara bheja OTP, chhode hue try ke baad restart, ulte order ke steps aur NULL method test karo. **Time complexity:** teen indexed joins; cost ek checkout ke andar ke pairs ke saath badhti hai, retries kam hon to lagbhag `O(N log N)`.
