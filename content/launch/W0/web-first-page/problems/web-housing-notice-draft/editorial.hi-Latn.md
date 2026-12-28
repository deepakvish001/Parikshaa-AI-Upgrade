## Idea

Ek file ke do tarah ke padhne wale hote hain: page dekhne aane wale log, aur file par kaam karne wale log. Comment doosre logon ke liye hai. Browser `<!--` padhta hai, aur wahan se tab tak kuch nahi dikhata jab tak use `-->` na mile.

Beech me kya hai, isse fark nahi padta. Shabd, tags, poori das lines: sab chhod diya jaata hai.

## Kadam-kadam

**1. Do private lines.** Nishaan poore paragraph ke aas-paas lagte hain, uske tags ke bahar:

```html
<!-- <p>Lata: print this on yellow paper.</p> -->
```

**2. Tayyar line.** Kisi line ko aise kuch samay ke liye chhupane ko comment out karna kehte hain. Use wapas laane ke liye dono nishaan hatao aur line ko waise hi rehne do.

**3. Jo note khatam hi nahi hua.** Browser do hyphen aur ek `>` dhoondhta hai. `->` me use wo nahi mile, isliye wo file ke ant tak padhta gaya. Office wali line aur thank you gayab ho gaye, jabki unme koi galti nahi thi. Jab page ka ant gayab ho, to us jagah ke theek upar khula comment dhoondho.

## Aam galtiyan

- **Chhupane ki jagah delete karna.** Page waisa hi dikhta hai, par Lata ke notes chale gaye. Isiliye gehri line unhe ginti hai.
- **Nishaan paragraph ke andar.** `<p><!-- … --></p>` me shabd chhup jaate hain par `<p>` nahi. Notice par ek khaali line reh jaati hai.
- **Sirf ek nishaan hatana.** Shuru ke bina ant ka nishaan saada text hai, aur page `-->` chhaap deta hai.
- **Zaroorat se bada comment.** Pehli private line se doosri tak ek hi comment beech ki buckets wali line ko bhi chhupa deta hai.
- **Comment me secret.** Zyadatar browsers me right click aur "View page source" se poori file dikhti hai, comments ke saath.

## Poora solution

[[code-tabs]]
