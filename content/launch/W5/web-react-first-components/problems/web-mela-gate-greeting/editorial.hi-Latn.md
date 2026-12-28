## Idea

JSX me do tarah ke tags hote hain. Kuch HTML ke hain, jaise `<p>` aur `<section>`. Baaki tumhare apne components hain. React inme farq sirf pehle akshar se karta hai: chhota matlab HTML, bada matlab component.

Isliye `<greeting />` ne function ko kabhi chalaya hi nahi. React ne `greeting` naam ka element bana diya, aur browser, jo aise element ko nahi jaanta, use khaali dikhata raha.

## Kadam dar kadam

**1. Function ka naam bade akshar se shuru karo.**

```jsx
function Greeting() {
  return <p className="greeting">Welcome to the mela!</p>;
}
```

`className` wala `greeting` chhota hi rehta hai. Wo style sheet ki class hai, component ka naam nahi.

**2. Tag me bhi wahi naam likho.**

```jsx
<h2>East gate</h2>
<Greeting />
```

Ab React bada akshar dekhta hai, `Greeting` ko chalata hai, aur uska paragraph yahan laga deta hai.

**3. Ek baar aur lagao.** West gate ko bhi wahi `<Greeting />` milta hai, uske `<h2>` aur `<p>` ke beech. Components hum isi liye banate hain: swagat ek jagah likha hai aur do jagah dikhta hai. Function me shabd badlo, dono gate badal jaate hain.

`MelaGates` bhi ek component hai. Ek component doosre components ko istemal kare, ye aam baat hai; bada page aise hi banta hai.

## Aam galtiyan

- **Sirf function ka naam badla.** Tag abhi bhi `<greeting />` hai, isliye page par kuch nahi badalta. Koi error bhi nahi aata, aur isi wajah se ye galti dhoondhna mushkil hai.
- **Sirf tag ka naam badla.** Ab `<Greeting />` `Greeting` naam ki cheez dhoondhta hai, aur wo hai hi nahi. Poora page khaali ho jaata hai, aur console me `Greeting is not defined` aata hai.
- **Swagat galat jagah par.** Component theek wahin dikhta hai jahan uska tag likha ho. Raasta batane wali line ke neeche wo jagah nahi hai jo humne maangi thi.

## Poora solution

[[code-tabs]]
