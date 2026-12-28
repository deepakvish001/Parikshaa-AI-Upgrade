## Idea

Flex ek line me sochta hai. Items ek row me rakhte ho, aur wrap hone par har nayi line apna hisaab alag karti hai. Team wall me dono taraf lines hain: rows bhi aur columns bhi, ek saath. **Grid** isi kaam ke liye bana hai.

Grid me har card ko width nahi dete. Parent ko batate ho ki uske columns kaun se hain, aur cards unme apni jagah le lete hain.

## Kadam-kadam

**1. Wall ko grid banao.** Flex ki tarah yahan bhi parent par ek line likhne se bachchon ki jagah badalti hai:

```css
.wall {
  display: grid;
}
```

Iske baad page lagbhag waisa hi dikhta hai. Jis grid ko columns ke baare me kuch nahi bataya, usme ek hi column hota hai.

**2. Batao ki columns kaun se hain.** Unki width ek ke baad ek likho:

```css
.wall {
  display: grid;
  grid-template-columns: 1fr 1fr 1fr;
}
```

`fr` ek naya unit hai: khaali width ka ek hissa. Teen columns ko ek-ek hissa mila, to teeno barabar chaude hue. `repeat(3, 1fr)` isi list ko chhota likhne ka tarika hai.

Rows ke baare me tumne kuch nahi kaha. Pehle teen cards pehli row bharte hain, aur chautha card agli row shuru karta hai. Jitni rows chahiye, grid khud bana leta hai.

**3. Cards ke beech jagah do.** `gap` tum flex se jaante ho. Grid me wo side me bhi kaam karta hai aur neeche bhi:

```css
.wall {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 12px;
}
```

Gap sirf cards ke beech aata hai, bahari kinaron par kabhi nahi. Grid pehle gaps nikaalta hai, phir baaki width baantta hai. 960 px ki wall par: 960 me se 24 gaye to 936, aur uska ek tihaai 312.

## Aam galtiyan

- **`1fr` ki jagah `auto`.** `auto` column apne sabse lambe text ki width se shuru hota hai, aur sirf bachi hui jagah barabar baanti jaati hai. Sabse lamba naam Vaishnavi Deshmukh ka hai, isliye unka column sabse chauda ho jaata hai.
- **Har card par margin.** Do padosi `6px` dete hain, isliye beech me sab sahi lagta hai. Par bahar wale cards ke bahar bhi `6px` hai, aur wall apne kinaron tak nahi pahunchti.
- **Pixels me columns.** `repeat(3, 312px)` ek laptop par sahi hai. Phone ke paas 960 px nahi hain, isliye page sideways scroll karta hai.
- **Flex ke saath `33.33%`.** Aise teen hi poori width le lete hain. Gaps ko 24 px aur chahiye, isliye teesra card agli line me gir jaata hai.

## Poora solution

Parent par teen lines, aur cards par kuch nahi:

[[code-tabs]]
