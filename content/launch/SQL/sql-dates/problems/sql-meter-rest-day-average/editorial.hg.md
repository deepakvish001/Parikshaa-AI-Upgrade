## Samasya

**Har bijli meter ke liye working days ke average units ko rest days ke average se compare karo.**

Rest day matlab Saturday, Sunday ya `holidays` mein likhi date.

## Samasya samjho

> **Note:** `strftime('%w', d)` **text** lautata hai, `'0'` (Sunday) se `'6'` (Saturday) tak. Use `'0'` aur `'6'` se compare karo, numbers se nahi, aur yaad rakho ki `'7'` hota hi nahi.

- Ek date `holidays` mein do baar aa sakti hai, do occasions ke saath. Phir bhi woh ek hi rest day hai.
- `units` NULL ho to meter padha nahi gaya. Use average se bahar rakho, 0 mat maano.
- Jis meter ki ek type ke din ki koi known reading nahi, use us column mein NULL milta hai.

## Hal tak pahuncho

**Kyun ye example?** Sample 1 mein weekend bhi hai aur weekday par holiday bhi, to rest day banne ke dono raaste dikh jaate hain.

Pehle har reading par rest ya working ka nishaan lagao. `EXISTS` sirf itna poochta hai ki date holiday hai ya nahi, isliye do occasions se reading kabhi copy nahi hoti. Seedha join use copy karta aur average bigad deta.

Phir meter se group karo. Bina `ELSE` wala `CASE` doosri type ke din par NULL deta hai, aur `AVG` NULL ko chhod deta hai. Ek hi pass mein dono columns mil jaate hain.

> **Note:** Integers par `SUM / COUNT` decimal hissa kaat deta hai. `AVG` aisa nahi karta.

## Code likho

Pehla tab readings par `EXISTS` se nishaan lagata hai. Doosra `UNION` se rest dates ka ek set banata hai, jo repeats hata deta hai, aur weekday din ke number ke hisaab se nikalta hai.

[[code-tabs]]

## Jaancho aur seekho

Do occasions wali date, bina padha meter, sirf weekend par padha gaya meter aur Saturday ko padne wala holiday try karo.

**Time complexity:** `N` readings aur `H` holiday rows ho to `holidays` ki key date se shuru hoti hai, isliye har lookup `O(log H)` hai. Nishaan lagana `O(N log H)` aur grouping zyada se zyada `O(N log N)`.

**Poocho ki din khaas hai ya nahi; har wajah se join mat karo.**
