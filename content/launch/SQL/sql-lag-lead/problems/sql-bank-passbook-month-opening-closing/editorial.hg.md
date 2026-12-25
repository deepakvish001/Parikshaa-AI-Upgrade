## Samasya

**Har account aur month ke liye pehle transaction se pehle ka balance aur aakhri ke baad ka balance nikalo.**

## Samasya samjho

Do baatein zaroori hain. `balance` transaction ke **baad** ki value hai, isliye opening pehli row ka `balance - amount` hai. Aur time order `made_on`, phir `made_at` hai; `txn_id` sirf batata hai ki ATM ne upload kab kiya.

> **Note:** `FIRST_VALUE` ya `LAST_VALUE` se pehle dekho ki tumhare `ORDER BY` mein koi tie na bache. Tie ho to "last" kismat par hai.

## Hal tak pahuncho

1. Ek din ke do transactions, ulte order mein upload hue. **Kyun ye example?** Sirf date wala aur `txn_id` wala order dono toot jaate hain.
2. Ek account mein March 2025 aur March 2026. **Kyun ye example?** Month key mein saal hona chahiye, isliye `substr(made_on, 1, 7)` lete hain.

Account aur month par partition, date aur time par order. Opening `FIRST_VALUE(balance - amount)` hai. Closing `LAST_VALUE(balance)` hai, par **default frame current row par ruk jaata hai**, isliye use `UNBOUNDED FOLLOWING` tak kheenchte hain. Ab mahine ki har row par wahi jodi hai, aur `DISTINCT` ek rakhta hai.

## Code likho

Ek named window dono columns ke kaam aati hai. Doosra tab har mahine ko dono siron se number deta hai aur number 1 wali rows rakhta hai.

[[code-tabs]]

## Jaancho aur seekho

Pehle sample mein March 1000 → 1500 → 700 → 2000 chalta hai, to opening 1000 aur closing 2000. April 2000 se khulta hai aur 2400 par khatam, March ke closing se match.

**Time complexity:** account, month aur time par sort `O(N log N)` hai; `DISTINCT` zyada se zyada ek aur sort jodta hai.

**Aam galtiyan:** default frame; order mein time na hona; pehle `balance` ko hi opening maanna; saal chhod dena.
