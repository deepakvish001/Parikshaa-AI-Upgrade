## Samasya

**Har poocha gaya naam kin addresses tak le jaata hai, agar le jaata hai to?**

```text
Input                                     Output
5 3                                       192.0.2.10 192.0.2.4
A mithai.example 192.0.2.10               loop
CNAME old-mithai.example mithai.example   not found
A mithai.example 192.0.2.4
CNAME juice.example ras.example
CNAME ras.example juice.example
Old-Mithai.example
juice.example
books.example
```

`Old-Mithai.example` ek alias hai, aur uske doosre naam ke addresses `192.0.2.10` aur `192.0.2.4` hain. `juice` aur `ras` tumhe gol gol ghumate hain, aur `books.example` ko koi nahi jaanta.

## Samasya samjho

- Ek naam ke kai addresses hona normal hai: badi site ki ek se zyada machines hoti hain.
- `not found` kuch kadam chalne ke baad bhi aa sakta hai, jab aakhri naam ka koi record na ho.

> **Note:** Kisi naam par `nslookup` ya `dig` chala kar aise records dekho. RFC 1034 mein niyam hai ki CNAME wale naam ka aur koi data nahi hota, aur loop ek error hai; RFC 4343 capital letters ke baare mein hai.

## Hal tak pahuncho

### Example 1: jagah badalne wala thela

Records: `pan` doosra naam hai `corner` ka, `corner` `gali` ka, `gali` `corner` ka. `pan` poocho: `pan` se guzro, `corner` se guzro, `gali` se guzro, aur `corner` phir aa gaya. Jawab `loop` hai, jabki khud `pan` dobara kabhi nahi mila.

**Kyun ye example?** ring mein wo naam hai hi nahi jahan se hum chale the.

### Brute force

Har kadam par saare records padho. 2000 records, 2000 kadam aur 1000 sawaalon par ye 4 billion baar dekhna hai.

### Optimal

Har naam ko ek roop mein lao: small letters, ant mein dot nahi. Ek `Map` aliases ka rakho aur ek addresses ki lists ka. Har sawaal ke liye pehle map mein kadam kadam chalo aur har naam ko ek `Set` mein daalo. Jo naam set mein pehle se hai uska matlab `loop`; jo naam alias nahi hai wahan chalna khatam.

## Code likho

Input padho, `answerNames` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(q * r) hai aur extra space O(r) hai.

Aam galti: Table ke liye plain object `{}` lena. Use `constructor` jaise words pehle se pata hain, isliye jo naam kisi ne likha hi nahi wo bhi maujood lagta hai. `Map` sach mein khaali shuru hota hai.

**Har naam ka ek roop, ek baar mein ek kadam, aur yaad ki kahan kahan ja chuke ho.**
