## Samasya

**Ek HTTP request padho aur uska method, path, query, host aur header lines ki ginti batao.**

```text
Input                           Output
1                               POST /orders table=4 canteen.test 3
6
POST /orders?table=4 HTTP/1.1
Host: canteen.test
Content-Type: text/plain
Content-Length: 11

2 samosa ok
end
```

Pehli line se `POST`, `/orders` aur `table=4` milte hain. Phir `Host`, `Content-Type` aur `Content-Length` teen header lines hain. Line `2 samosa ok` khaali line ke neeche hai, isliye wo body hai.

## Samasya samjho

- Pehli line header nahi hai aur gini nahi jaati.
- `Host` headers mein kisi bhi jagah ho sakta hai.
- Port, jaise `:8080`, `Host` ki value ka hi hissa hai.

> **Note:** Asli raaste par in lines mein se har ek do na dikhne wale characters par khatam hoti hai, jinhe CR aur LF kehte hain. Hamare program ne unhe hata diya hai. Asli request dekhne ke liye browser ke developer tools ka network tab kholo aur kisi entry par click karo. Ye roop RFC 9112 mein likha hai.

## Hal tak pahuncho

### Example 1: ek order, saath mein note

Lines lo `PUT /cart?id=3 HTTP/1.1`, `Host: a.test:81`, `Content-Length: 6`, ek khaali line aur `Tea: 2`. Target se `/cart` aur `id=3` milte hain. Do headers aate hain, aur host `a.test:81` hai. Khaali line par hum ruk jaate hain. Jawab `PUT /cart id=3 a.test:81 2` hai.

**Kyun ye example?** Note `Tea: 2` header jaisa dikhta hai, phir bhi gina nahi jaata.

### Brute force

Text par ek ek character chalo aur yaad rakho ki kis hisse mein ho. Time utna hi hai, par bahut si conditions sahi likhni padti hain.

### Optimal

Kaam lines ko karne do. Pehli line ko spaces par aur target ko pehle `?` par kaato. Phir doosri line se pehli khaali line tak neeche jao. Har line gino, aur jo `Host: ` se shuru ho uska baaki hissa rakh lo. 20000 lines ki request ke liye bhi ek chhoti si walk kaafi hai.

## Code likho

Input padho, `readRequest` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(L) hai aur extra space O(k) hai.

Aam galti: Saari lines mein `Host` ya `:` dhoondhna. Body mein koi bhi text ho sakta hai, aisi line bhi jo bilkul header jaisi dikhe.

**Pehle dekho headers kahan khatam hote hain, phir sirf uske upar ka hissa padho.**
