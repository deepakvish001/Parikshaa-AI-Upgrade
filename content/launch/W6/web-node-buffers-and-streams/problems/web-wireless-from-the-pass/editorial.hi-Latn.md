## Idea

Pehle saare pieces jodne se letters sahi aate hain, par aakhri piece ke baad hi. Har piece ko akele text banana tez hai, par har kata hua letter toot jaata hai. Beech ka raasta: **jo poora hai de do, jo ek se teen bytes adhoore hain unhe rakho, aur agle piece ke aage laga do.** Node me ye yaad-daasht bani banayi hai: `StringDecoder`.

## Ek-ek kadam

**1. Generator ek stage hai.** `pipeline(source, stage, sink)` beech me async generator function leta hai. Use pichhle stage ke pieces ke saath call kiya jaata hai, aur jo wo yield karta hai wo agle ko jaata hai. Koi dhakka nahi deta: agla piece tabhi maanga jaata hai jab `for await` loop phir ghoomta hai, isliye dheemi screen bhejne wale ko khud dheema kar deti hai.

**2. Yaad rakh kar decode karo.** `decoder.write(piece)` poore letters return karta hai aur kate hue ke bytes rok leta hai. UTF-8 ki wajah se ye ho paata hai: letter ka pehla byte batata hai ki usme kitne bytes hain, do, teen ya chaar.

**3. Ant.** Loop ke baad `decoder.end()` batata hai ki kya ab bhi ruka hai. Koi letter kat gaya ho to wo ek `�` deta hai, taaki padhne wale ko dikhe ki kuch chhoot gaya.

**4. Har call ka apna decoder.** Wo function ke andar banta hai, kyunki uski yaad-daasht ek hi report ki hai.

`new TextDecoder()` ka `decode(piece, { stream: true })` bhi yahi karta hai, browser me bhi.

## Aam galtiyan

- **Sab kuch jama karna.** Text sahi hai, par toofan guzarne ke baad aata hai. Report bahut lambi ho to memory bhi bhar jaati hai.
- **File ke top par decoder.** Tab ek saath aayi do reports ruke hue bytes baant leti hain.
- **Ant bhool jaana.** Kata letter gayab ho jaata hai, aur report poori lagti hai.
- **Sirf aakhri byte rokna.** Hindi letter me ek ya do bytes kam ho sakte hain, emoji me teen tak.

## Poora solution

[[code-tabs]]
