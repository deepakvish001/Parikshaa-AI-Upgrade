## Samasya

**100 m ke liye sabse tez time, sabse dheema time aur bina time wale runners ki ginti batao.**

Sample me race poori karne walon ne 12.8, 13.5 aur 12.1 seconds liye, aur Bela poori nahi kar paayi. Jawab 12.1, 13.5 aur 1 hai.

## Samasya samjho

Tez ka matlab chhota number, isliye best time minimum hai.

> **Note:** `MIN` aur `MAX` NULL chhod dete hain. Har value NULL ho, ya koi row na ho, to wo NULL lautate hain.

Sawaal bhi yahi maangta hai, isliye gayab times ko badalne ki zaroorat nahi.

## Hal tak pahuncho

Aisi race lo jisme dono runners gir gaye aur kisi ka time nahi.

**Kyun ye example?** Ye nakli values banane ka khatra dikhata hai. NULL ko 0 banao to report kehti hai ki koi 0 seconds me daud gaya. Use 100 banao to 100 ka jhootha time aa jaata hai.

Waise hi chhodo to `MIN` aur `MAX` NULL dete hain, jo imaandari se kehta hai ki koi time nahi. Bina time wale hain saari rows minus bhare hue times: `COUNT(*) - COUNT(time_seconds)`.

Event bilkul theek match hona chahiye. "100 se shuru" jaisa pattern 1000 m ko bhi pakad leta hai.

## Code likho

`WHERE` me event filter karo aur teen aggregates lagao. Doosra tab ek test ka sum karke gayab times ginta hai, aur zero rows ke case ke liye `COALESCE` se bachata hai.

[[code-tabs]]

## Jaancho aur seekho

Zero rows, sirf doosre events, barabar times aur bahut dheemi race try karo.

**Time complexity:** `n` rows ka ek scan, `O(n)`; `event` aur `time_seconds` par index dono sire jaldi de sakta hai.

**Aam galtiyan:** `MIN` aur `MAX` ulta lagana; NULL ko badalna; event ko dheele pattern se match karna.

**Gayab value ko gayab rehne do, jab tak sawaal use koi matlab na de.**
