## Idea

React ka page functions se banta hai. Har function page ka ek hissa return karta hai, aur React us hisse ko uski jagah par laga deta hai. Aise function ko component kehte hain. Wo jo return karta hai use hum tags me likhte hain, seedha JavaScript file ke beech. Likhne ke is tareeke ka naam JSX hai.

## Kadam dar kadam

**1. Pehle bana hua component dekho.** `OpeningHours` me teen cheezein hain: ek naam, ek `return`, aur gol brackets me tags.

```jsx
export function OpeningHours() {
  return (
    <section className="hours">
      <h2>Open today</h2>
      ...
    </section>
  );
}
```

`export` ki wajah se `main.jsx` is function ko istemal kar paati hai. HTML ke `class` ko JSX me `className` likhte hain.

**2. Khaali section bharo.** `ShopSign` ka dhaancha pehle se waisa hi hai. Bas andar ka hissa baaki hai:

```jsx
<h1>Anand Juice Corner</h1>
<p>Sugarcane juice, ₹30 a glass</p>
<p>Mosambi juice, ₹50 a glass</p>
```

**3. Page dekho.** Tumne browser se kuch jodne ko nahi kaha. Tumne tags return kiye, aur `main.jsx` React se unhe dikhane ko pehle hi keh chuki thi.

## Aam galtiyan

- **`return` apni line par akela.** JavaScript line wahin khatam kar deta hai aur kuch wapas nahi deta. Neeche ke tags tak baat pahunchti hi nahi, isliye board gayab ho jaata hai, aur koi error wajah nahi batata. Bracket usi line par khulna chahiye: `return (`.
- **`h2` bhi copy ho gaya.** Chhoti patti me `<h2>` hai, kyunki wo dukaan ka ek hissa hai. Dukaan ka naam page ki main heading hai, isliye wo `<h1>` hai.
- **Dono juice ek hi `<p>` me.** File me nayi line page par sirf ek space hai, jaise HTML me. Board par do lines chahiye to do tags chahiye.
- **Padosi ke upar likh dena.** Dono functions ek hi file me hain. Usi ko badlo jiska naam kaam me diya hai.

## Poora solution

[[code-tabs]]
