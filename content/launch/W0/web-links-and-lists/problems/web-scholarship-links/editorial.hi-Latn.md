## Idea

Page ke sirf links padho, ek ke baad ek, aas-paas ke text ke bina. Bahut log page par aise hi chalte hain: screen reader ki links wali list se, Tab key se, ya jaldi se nazar daal kar. Agar har link phir bhi bata de ki wo kahan jaata hai, to shabd sahi hain.

## Kadam-kadam

**1. Shabd.** `See who can apply` ko apne aage koi sentence nahi chahiye. Purane shabd `click here` batate hain ki haath kya kare, ye nahi ki insaan ko kya milega.

**2. File.** `download` "kholo" ko "save karo" bana deta hai:

```html
<a href="papers.txt" download="scholarship-papers.txt">Download the list of papers</a>
```

`href` site par file ka naam hai. `download` ki value visitor ke phone par uska naam hai. Wahan ek mahine baad `papers.txt` se kuch samajh nahi aata. Ye tumhari apni site ki files ke liye chalta hai.

**3. Doosri site.** `target="_blank"` ka matlab hai naya tab. `rel` batata hai ki do pages ka aapas me kya rishta hai: `noopener` ke saath naya page tumhare tab ko kahin aur nahi bhej sakta. Aaj ke browsers `_blank` ke liye ye khud karte hain, par purane nahi karte, isliye likhna achha hai. `rel="noopener noreferrer"` bhi sahi hai; wo ye bhi chhupata hai ki visitor kis page se aaya.

Naya tab chaunka deta hai, kyunki wahan Back button kuch nahi karta. Isliye shabdon me bata do: `(opens in a new tab)`.

## Aam galtiyan

- **Sirf `here` link hai, aur achhe shabd uske paas khade hain.** Links ki list ab bhi "here" kehti hai. Shabdon ko `<a>` ke andar rakho.
- **Har cheez ke liye naya tab.** Tab phone tabs se bhar jaata hai. Apni site ke page usi tab me khulte hain.
- **`rel` ke bina `target`.** Dikhta same hai, isliye kisi ko pata nahi chalta.
- **Bina naam ka `download`.** File save hoti hai, par `papers.txt` naam se.

## Poora solution

[[code-tabs]]
