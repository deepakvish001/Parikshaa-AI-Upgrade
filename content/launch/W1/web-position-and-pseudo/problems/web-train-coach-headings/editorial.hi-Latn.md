## Idea

Sticky heading apne **sabse paas wale scrolling box** ke kinare par tikti hai. Aam taur par wo page hota hai. Lekin `overflow: hidden` chupke se card ko hi ek scrolling box bana deta hai, jo kabhi scroll hota hi nahi. Heading phir page ko nahi, card ko dekhti hai, jiske andar kuch nahi hilta. Isliye ilaaj heading me nahi, card me hai.

## Kadam-kadam

**1. Heading ko tikao.** `top` batata hai ki wo kahan rukegi. Neela bar pehle `56px` dhakta hai, isliye heading uske neeche rukti hai:

```css
.coach-name {
  position: sticky;
  top: 56px;
}
```

Ye sahi hai, phir bhi heading nahi rukti. Ulta wo `56px` neeche khisak kar pehli berth par aa jaati hai. Yahi ishaara hai: wo screen se nahi, apne card se naap rahi hai.

**2. Parents ko dekho.** Heading se upar ki taraf jao aur aisa `overflow` dhoondho jo `visible` nahi hai. Card par `overflow: hidden` hai. Wo ek achhi wajah se tha: peeli patti ke kone chaukor hain, aur card unhe kaat deta hai.

**3. Kaato, par scrolling box mat banao.** `overflow: clip` usi tarah kaatta hai, par scrolling box nahi banata:

```css
.coach { overflow: clip; }
```

Ab sabse paas wala scrolling box page hai, aur heading tik jaati hai.

**4. S1 apne aap kyun chala jaata hai?** Sticky box apne parent se bahar kabhi nahi ja sakta. Card ka end upar aata hai to apni heading ko saath dhakel deta hai. "Ek baar me ek naam" muft me mil jaata hai.

## Doosra sahi tareeka

`overflow` wali line hatao, aur jo cheezein konon ko chhoo rahi hain unhe gol karo: upar heading aur neeche aakhri berth, dono `18px`. Code zyada hai, par bahut purane browsers me bhi chalta hai.

## Aam galtiyan

- **Bada `z-index`.** Heading kisi ke peeche chhupi nahi hai. Wo bas tikti nahi.
- **`top: 0`.** Heading tikti hai, par neele bar ke peeche.
- **Sirf `overflow` hatana.** Naam tik jaate hain, par peele kone card se bahar nikal aate hain.
- **Sirf heading ko gol karna.** Aakhri berth ka apna background hai, isliye neeche ke kone chaukor ho jaate hain.

## Poora solution

[[code-tabs]]
