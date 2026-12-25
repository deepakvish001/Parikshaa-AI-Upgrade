## Samasya

**Har area mein woh ghar list karo jinke upar area ke padhe gaye gharon ke paanchve hisse se kam ghar hain.**

## Samasya samjho

Hissa har area ke size se napa jata hai, isliye har area se chune gaye gharon ki ginti alag hoti hai.

- Na padhe gaye meters list aur ginti, dono se bahar rehte hain.
- Barabar readings ko ek hi jawab milta hai.
- Chhote area mein bhi ek inspector jata hai: sabse bhaari ghar ke upar 0 ghar hote hain.

> **Note:** SQL likhne se pehle sentence ko comparison banao: `above < homes / 5`, poori exact division ke saath.

**Kyun ye example?** Alag size ke do areas dikhate hain ki area badhne par chune gaye ghar bhi badhte hain.

## Hal tak pahuncho

Har area ko paanch barabar dheron mein baantna lubhata hai. Lekin dher row ginti se kat-te hain, isliye same reading wale do ghar alag dheron mein ja sakte hain.

Chahiye upar wale gharon ki ginti. `RANK` yeh seedha deta hai: uski value minus 1. Usi area par `COUNT(*) OVER` size deta hai.

Division doosra jaal hai. SQLite mein `4 / 5` ka jawab 0 hai. Doosri taraf multiply karo: `(place - 1) * 5 < homes`.

Doosra tab subquery use karta hai.

## Code likho

Na padhe gaye meters pehle block ke andar filter karo, taaki place aur size dono unhe na dekhein. Place par filter bahar lagao.

[[code-tabs]]

## Jaancho aur seekho

Ek ghar wala area, 6 wala area, aur top par teen barabar readings try karo.

**Time complexity:** `N` meters ko sort karna `O(N log N)` hai. Subquery wala tareeka `area` par index ke bina `O(N^2)` tak ja sakta hai.

**Seekh:** jab barabar values ko saath rakhna ho, to upar wale gino, rows ki jagah nahi.
