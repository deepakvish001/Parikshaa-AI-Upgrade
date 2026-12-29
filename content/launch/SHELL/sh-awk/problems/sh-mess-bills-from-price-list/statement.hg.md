**Function `bills` likho** jo har student ka total aur bina price wale orders ki ginti print kare.

Use do file names milte hain: `$1` price list hai (lines `item price`) aur `$2` orders (lines `student item qty`).

Har student ke liye ek line mein `student total missing` print karo.

- `total` us student ke listed items wale orders ka `price * qty` jod hai.
- `missing` us student ki un order lines ki ginti hai jinka item price list mein nahi hai.
- Students usi order mein print hote hain jis order mein unki pehli order line aayi.
- Kisi item ki kai price lines hon, to aakhri wali chalti hai.
- Price `0` ho sakta hai. Free item bhi listed item hai.
- Price list khaali bhi ho sakti hai.
