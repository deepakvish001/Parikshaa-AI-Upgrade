School ki magazine web par hai. Uske pages mein links chhote hote hain, jaise `../cover`. Browser ko aise link se poora address banana hota hai, us page ke address ki madad se jis par link hai.

**Kaatna.** Page ka address aur link, dono ek hi tarah kaate jaate hain. **Fragment** pehle `#` se shuru hota hai. **Query** usse pehle wale hisse mein pehle `?` se shuru hoti hai. Aage jo bacha wo **path** hai, aur poore address mein scheme (`http` ya `https`), `://` aur host bhi. Query apna `?` aur fragment apna `#` rakhta hai, chahe sign ke baad kuch na ho.

**Jodna.** Jo case pehle fit ho wahi lo:

1. Link `http://` ya `https://` se shuru hota hai: wo khud poora address hai.
2. Link `//` se shuru hota hai: wo bina scheme ka poora address hai. Aage page ka scheme aur `:` lagao.
3. Link ka path `/` se shuru hota hai: scheme aur host page se, path link se.
4. Link ka path khaali hai: scheme, host aur path page se. Link mein query na ho to query bhi page ki.
5. Koi aur path: scheme aur host page se. Naya path hai page ka path uske aakhri `/` tak, use milakar, aur uske baad link ka path.

Case 4 ko chhod kar query link ki apni hoti hai, ya nahi hoti. Fragment hamesha link ka apna hota hai, ya nahi hota.

**Saaf karna.** Case 1, 2, 3 aur 5 mein path phir saaf hota hai. Pehle `/` ke baad path pieces ki row hai jinke beech `/` hai; piece khaali bhi ho sakta hai. Left se right chalo:

- Piece `.` hata do.
- Piece `..` ko hatao, aur saath mein usse pehle ka sabse paas wala piece jo abhi bacha hai. Koi na ho to sirf `..` hatega.
- Sabse aakhri piece `.` ya `..` tha to naya path `/` par khatam hota hai.

Baaki saare pieces rehte hain, khaali wale bhi aur `c..` jaise names bhi. Path ka pehla `/` hamesha rehta hai. Query aur fragment kabhi saaf nahi kiye jaate.

**`resolveLink(page, link)` likho**, jo poora address text mein return kare. Aas paas ka program input padhta hai aur print karta hai.
