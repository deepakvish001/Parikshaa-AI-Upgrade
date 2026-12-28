## Idea

Dono hisse "chale jaate hain", par dono ka matlab ek nahi hai. Insaan jo likhta hai, input use page me hi, apne element me rakhta hai. Isliye sawaal ye hai: kya wo element ja sakta hai?

- Message ko waisa hi wapas aana hai. Uska element **rehna** chahiye, bas nazar se door.
- Secret ko chala jaana hai. Uska element **hatna** chahiye, aur word uske saath chala jaata hai.

## Kadam dar kadam

**1. Message ko modo.** HTML ka attribute `hidden` prop se true ya false leta hai:

```jsx
<div className="message-part" hidden={!messageOpen}>
```

React sirf ye attribute badalta hai. Dono fields wahi elements rehte hain, isliye unka text bhi rehta hai. Browser hidden hisse ko nahi banata, aur Tab key usme nahi rukti. Fields ab bhi form me hain, isliye Hand over unhe bhejta hai.

`style={{ display: messageOpen ? "grid" : "none" }}` bhi yahi kaam karta hai.

**2. Secret ko bahar nikaalo.**

```jsx
{secretWanted && (
  <div className="secret-part">…</div>
)}
```

`secretWanted` false ho to React elements ko hata deta hai. Agle tick par wo naye banata hai, aur naya field khaali hota hai.

## Aam galtiyan

- **Dono hisson ke liye `&&`.** Sahi lagta hai, jab tak koi message ko mode nahi. Fields phenk diye jaate hain, aur `Happy birthday` bhi unke saath.
- **Dono hisson ke liye `hidden`.** Word `mango` nazar se door hai aur ab bhi page par hai. Agle tick par wo wapas aata hai, aur Hand over use clerk ko bhej deta hai.
- **Dono ulte lagana.** Phir dono niyam ek saath toot-te hain: message kho jaata hai aur secret reh jaata hai.
- **`opacity: 0` ya `height: 0` se modna.** Aankh ko kuch nahi dikhta, par Tab key ab bhi fields me jaati hai, aur insaan aisi jagah likhta hai jo kisi ko nahi dikhti.

## Yaad rakhne wala niyam

Poochho ki andar ki cheezon ka kya hona chahiye. Unhe rakhna hai to chhupao. Unhe bhoolna hai to render mat karo. Bina fields ke saade text ke liye dono tareeke ek jaise dikhte hain, aur wahan `&&` hi aam hai.

## Poora solution

[[code-tabs]]
