## Idea

Jis field me list ho, us par lagaya filter list ke **andar** dekhta hai. Isliye teen sawaalon ke liye teen chhote filters kaafi hain, aur koi loop nahi.

[[code-tabs]]

## Teen filters

- **`{ clubs: club }`**: list wale field ke saamne ek text. List ka koi bhi element iske barabar ho to MongoDB us document ko le leta hai. Filter wahi hai jo saade field ke liye hota hai.
- **`{ clubs: { $all: clubs } }`**: aapka diya har naam list me kahin na kahin hona chahiye. Kram kuch bhi ho, aur doosre naamon se koi farak nahi padta.
- **`{ clubs: { $size: n } }`**: list me theek `n` elements hain. `0` ke liye ye khaali lists dhundhta hai.

## Aam galtiyan

- **`{ clubs: ["Chess", "Kho-kho"] }`**. Ab field ke saamne poori list hai, isliye poori list compare hoti hai: wahi naam, wahi kram, aur kuch nahi. Tashi Namgyal milte hain, Gurpreet Sandhu nahi.
- **`$all` ki jagah `$in`**. `$in` ka matlab hai "inme se kam se kam ek". Wo "Chess ya Kho-kho" ka jawab deta hai, aur Meenakshi Iyer bhi aa jaate hain, jo sirf chess khelte hain.
- **`"clubs.0": club`**. Raaste me number list ki ek jagah hai. Isse sirf wo milte hain jinhone ye club sabse pehle join kiya.
- **"3 clubs me" ke liye `"clubs.2": { $exists: true }`**. Teesra club hai, to iska matlab hua 3 **ya zyada**. Ye filter kaam ka hai, kyunki `$size` sirf ek theek number leta hai, `$gte` nahi. Par ye doosre sawaal ka jawab hai.
