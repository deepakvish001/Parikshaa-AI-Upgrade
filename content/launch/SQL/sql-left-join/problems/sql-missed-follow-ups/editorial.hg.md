## Samasya

**Wo discharged patients dhundo jinka jaane ke baad 14 din mein koi attended follow-up nahi hua.**

## Samasya samjho

Hum kuch aisa dhund rahe hain jo missing hai. Ise anti join kehte hain: wo left rows rakho jinhe koi jodidaar nahi mila.

> **Note:** Anti join mein "jodidaar" ki poori definition `ON` mein jaati hai. `WHERE` mein bas ye test hota hai ki jodidaar ki key NULL hai.

## Hal tak pahuncho

1. Ek discharge jiski koi visit nahi. **Kyun ye example?** Sabse simple missing case.
2. Din 25 wali visit, ya aisi visit jo attend nahi hui. **Kyun ye example?** Row hai, par ginni nahi chahiye.
3. Ek visit din 7 par aur doosri din 24 par. **Kyun ye example?** Discharge done hai, chahe uski ek row kharab ho.

Example 3 batata hai ki saari visits join karke kharab rows filter karna galat hai: kharab row us patient ko list kar degi jo aaya tha. Isliye sirf achhi visits join ho sakti hain. Achhi visit attended hoti hai, discharge ke din ke baad hoti hai aur `date(discharged_on, '+14 days')` se baad ki nahi hoti.

## Code likho

Doosri query yahi baat `NOT EXISTS` se kehti hai, aur din ginne ke liye `julianday` use karti hai.

[[code-tabs]]

## Jaancho aur seekho

Sample mein Gopal ki visit har test pass karti hai, to uski row mein visit id hai aur `WHERE` use hata deta hai. Imran ki visit late hai aur Juhi aayi nahi, to dono ko NULL row milti hai aur wo rehte hain. Hina ki koi row thi hi nahi.

Samay har discharge ke liye visits ka ek index lookup aur sort hai, lagbhag `O((D + F) log(D + F))`.

**Aam galtiyan:** `attended` ko ignore karna; join ke baad kharab visits filter karna; usi din wali visit ko ginna.
