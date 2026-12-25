## Samasya

**Bahut saari files saaf aur rename kaise karein ki ek bhi na khoye?**

```text
Input                      Output
3                          folders 1
rack1/My Notes.TXT|maths   rack1/my_notes.txt|maths
rack1/draft.tmp|old
rack2/x|
```

Pehle `.tmp` file aur khaali file delete hoti hai. `My Notes.TXT` `my_notes.txt` banti hai, aur `rack2`, jisme ab file nahi, hata diya jaata hai.

## Samasya samjho

- Pehle se saaf naam kabhi nahi badalte, isliye wo sabse pehle hi bhare hue hain.
- Rename ka order tay karta hai ki kise kaunsa number mile.

> **Note:** `mv` maujood file ko chup chaap badal deta hai, aur `$(find ...)` naam ko space par tod deta hai.

## Hal tak pahuncho

### Example 1: bhara hua number

Ek folder mein `p.txt`, `p_2.txt` aur `P.txt` hain. Sirf `P.txt` saaf nahi hai. Uska saaf naam `p.txt` maujood hai, to `p_2.txt` try karo; wo bhi hai, to `p_3.txt`, jo khaali hai. Teeno text bach jaate hain. Agar script sirf `_2` try karti, to `p_2.txt` ka text chala jaata.

**Kyun ye example?** pehla khaali number hamesha 2 nahi hota.

### Brute force

Bhare naamon ka apna array rakho aur har rename par use dhundho. Chalta hai, par ye wahi dohraata hai jo file system pehle se jaanta hai, aur array ko har delete aur move ke saath milaakar rakhna padta hai.

### Optimal

Pehle delete karo, ek `find` se jisme `-iname` aur `-empty` ho. Phir files ko null ending ke saath list karo, sort karo, aur har ek ka saaf naam `${name,,}` aur `${new// /_}` se banao. Aakhri dot par todo, aur jab tak `-e` kahe ki target hai, number badhate jao. Khaali folders ek aur `find` se: `-delete` neeche se upar chalta hai, isliye khaali hua parent bhi hat-ta hai.

## Code likho

Input padho, `tidy` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n^2) hai aur extra space O(n) hai.

Aam galti: target check kiye bina rename karna, jisse bina kisi error ke files kho jaati hain.

**Move se pehle dekho, aur har naam quote karo.**
