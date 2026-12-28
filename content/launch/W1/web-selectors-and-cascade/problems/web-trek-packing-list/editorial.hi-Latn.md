## Idea

Page ek parivaar jaisa hai: har tag ka ek parent hai, bachche hain, aur bhai-behen hain. Tum kisi tag ko is parivaar me uski jagah se pakad sakte ho. Isliye list ko nayi classes nahi chahiye, aur baad me aane wala bag bhi turant sahi dikhta hai.

## Kadam-kadam

**1. Andar kahin bhi.** Wazan items me hain, andar ki lists me hain aur ek paragraph me bhi. Sab me ek hi baat common hai: wo bag ke andar kahin hain. Ek space yahi kehta hai:

```css
.bag em {
  color: rgb(125, 226, 209);
}
```

Guide wala `em` doosre section me hai, isliye wo bahar rehta hai.

**2. Ek kadam neeche.** Andar ke items bhi `.list` ke andar hi hain, bas aur gehre. `>` pehle kadam ke baad ruk jaata hai:

```css
.list > li {
  background-color: rgb(61, 52, 104);
}
```

**3. Theek agla.** `h2 + p` paragraph ko tabhi rangta hai jab wo heading ke theek baad aaye. Day bag me dono ke beech list hai, isliye wo paragraph apna rang rakhta hai.

**4. Baad ke saare.** `.full ~ li` usi list ka har agla item leta hai, ek ho ya das. Ye peeche kabhi nahi dekhta, isliye pehle ke items chamakte rehte hain.

"900 g" ka wazan apna rang rakhta hai, kyunki rule 1 seedha `em` se baat karta hai. Grey rang to use bas apne bahar wale `li` se milta.

## Aam galtiyan

- **`>` ki jagah space.** `.list li` andar ke har item ko bhi rang deta hai, dabbe ke andar dabba.
- **`~` ki jagah `+`.** Sirf camera stand grey hota hai, aur shoes aise dikhte hain jaise pack ho gaye hon.
- **`h2 ~ p`.** Ye heading ke baad ke saare paragraphs rang deta hai, sirf pehla nahi.
- **`li em`.** Main bag par ye baith jaata hai, par guide ki list ko bhi rang deta hai aur day bag ke paragraph wala wazan chhod deta hai.

## Poora solution

[[code-tabs]]
