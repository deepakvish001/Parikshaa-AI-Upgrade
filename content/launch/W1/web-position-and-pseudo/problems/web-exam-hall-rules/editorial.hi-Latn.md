## Idea

List item ke do hisse hote hain: uska content, aur aage ek chhota box jo browser banata hai, number ya dot ke saath. CSS me us box ka naam hai `::marker`. Isliye marks banane ki zaroorat nahi. Jo pehle se hain, bas unhe style karna hai.

## Kadam-kadam

**1. Numbers.** Mark ko chuno, item ko nahi:

```css
.rules li::marker {
  color: var(--ink);
  font-weight: 700;
}
```

Text `::marker` ke andar nahi hai, isliye uska colour aur weight wahi rehta hai.

**2. Cross.** Mark me kya likha ho, ye `list-style-type` tay karta hai. Wo `decimal` jaise naam leta hai, aur quotes me koi bhi text:

```css
.never { list-style-type: "✕ "; }
```

Quotes ke andar ka space zaroori hai: apne text ke saath browser koi gap nahi jodta.

**3. Uska colour** numbers ki tarah hi set hota hai, `.never li::marker` se.

## Marks haath se kyun nahi banate?

Kai log `list-style: none` likh kar number `::before` me daalte hain. Phir jo list khud karti thi wo sab dobara karna padta hai: ginna, 5 se shuru karna, aur doosri line ko mark se door rakhna. List ke apne mark me ye sab muft hai.

`::marker` kuch hi properties leta hai: colour, font wali, `content` aur kuch aur. Padding ya background ka wahan koi asar nahi. Number ke peeche gol badge chahiye ho, tab `::before` sahi tool hai.

## Aam galtiyan

- **`li` par colour.** Poora rule neela aur bold ho jaata hai.
- **`list-style-position: inside`.** Mark pehli line ka hissa ban jaata hai, aur doosri line uske neeche khisak jaati hai.

## Poora solution

[[code-tabs]]
