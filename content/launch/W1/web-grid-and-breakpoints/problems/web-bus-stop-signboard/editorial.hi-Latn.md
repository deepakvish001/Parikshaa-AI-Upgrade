## Idea

Har hisse se ek sawaal poochho: kya screen ke saath iski width badal sakti hai? Route number ko har jagah wahi chhota box chahiye. Time ko bhi har jagah utni hi jagah chahiye. Sirf manzil zyada jagah le sakti hai ya kam me kaam chala sakti hai.

Yaani do columns **pakke** hain aur ek **khula**. Grid me ye ek hi line me likha jaata hai, kyunki uske columns alag-alag units me ho sakte hain.

## Kadam-kadam

**1. Har row ko teen columns wala grid banao:**

```css
.route {
  display: grid;
  grid-template-columns: 56px 1fr 72px;
}
```

Grid pehle pixels nikaalta hai: 56 aur 72. Phir jo bacha wo sab `1fr` ko milta hai. Jab `fr` wala column ek hi ho, tab uske number se farak nahi padta: ek me se ek hissa matlab poora bacha hua.

**2. Hisson ke beech jagah jodo:**

```css
.route {
  gap: 12px;
}
```

Beech wale ko hissa milne se pehle gaps bhi nikal jaate hain. 375 px ke phone par row ke andar 319 px hain: 319 me se 56, 72 aur 24 gaye to 167. Laptop par yahi line 584 deti hai. Media query ek bhi nahi likhi.

**3. Dekho lambi manzil kya karti hai.** "Railway Station East Gate, then General Hospital and Medical Square" me kai shabd hain, isliye wo beech wale column me hi mudti hai. Row oonchi ho jaati hai. Sides ki width wahi rehti hai, kyunki `56px` wala column apne padosiyon se nahi poochhta.

Har `.route` apna alag grid hai, phir bhi columns har row me ek seedh me hain. Saari rows barabar chaudi hain aur unme wahi pakke numbers lage hain.

## Aam galtiyan

- **Flex me sides par `width`.** Flex row me `width: 56px` bas ek ichchha hai. Flex items shrink ho sakte hain, aur jab lambi manzil jagah maangti hai to teeno thoda-thoda sikudte hain. Flex me sides ko `flex: 0 0 56px` aur `flex: 0 0 72px` chahiye, aur beech wale ko `flex: 1`. Wo bhi sahi hai, bas lamba hai.
- **Teeno ke liye `fr`.** `7fr 73fr 9fr` laptop par sahi numbers deta hai. Phone par baaki sab ke saath sides bhi sikud jaati hain, aur "24B" apne box me nahi samaata.
- **Sides ke liye `auto`.** `auto 1fr auto` har side ko uske apne text jitna chauda banata hai. Bus 7 ko patla box milta hai aur bus 112 ko chauda, isliye manzilein alag-alag jagah se shuru hoti hain.
- **Beech wale ko kam se kam width dena.** `minmax(160px, 1fr)` padhne wale ke liye achha lagta hai. Par 320 px par sirf 112 px khaali hain, isliye row zyada chaudi ho jaati hai aur time uske kinare se bahar khisak jaata hai.

## Poora solution

[[code-tabs]]
