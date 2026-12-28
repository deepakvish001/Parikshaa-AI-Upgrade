## Idea

Sign ke do chehre hain, aur prop `open` batata hai ki kaunsa saamne hai. JSX ke braces me wo sab aa sakta hai jo ek value deta hai. `if` koi value nahi deta, wo sirf chunta hai ki kaunsi lines chalengi. `open ? a : b` value deta hai: `open` true ho to `a`, false ho to `b`.

## Kadam dar kadam

**1. Bada shabd.** Heading wahi rehti hai, sirf uska text chuna jaata hai:

```jsx
<h2 className="now">{open ? "Open now" : "Closed"}</h2>
```

Ise bolkar dekho: "Open? To Open now, warna Closed." `open === true` likhna zaroori nahi, kyunki `open` pehle se true ya false hai.

**2. Neeche ki line.** Ye usi condition par chalti hai, par har jawab me samay alag prop se aata hai:

```jsx
<p className="next">{open ? `Until ${closesAt}` : `Opens at ${opensAt}`}</p>
```

Dukaan khuli ho to log jaanna chahte hain ki kab tak. Band ho to ye ki wapas kab aayein.

**3. Chaaron buttons dabao.** Shutter batata hai ki sahi kya hai. Wo neeche hai to sign par `Closed` hona chahiye.

Tum `if` bhi use kar sakte ho, bas braces ke andar nahi: `return` ke upar wo do variables bhar sakta hai, aur JSX phir unhe dikhata hai. Ek chhote text ke liye `? :` padhna aasaan hai, kyunki dono jawab saath-saath dikhte hain.

## Aam galtiyan

- **Dono jawab ulte.** Pehla jawab, `?` ke baad wala, true ke liye hai. Ulta likhoge to band shutter ke aage sign `Open now` kehta hai.
- **Sirf bada shabd badalta hai.** Raat 11 pm par sign `Closed` aur `Until 10 pm` kehta hai. Jo bhi text `open` par depend karta hai, use apna chunaav chahiye.
- **Dono samay sign par.** Bina condition ki do lines hamesha dono banti hain. Chunaav ek ko dikhata hai aur doosri ko chhod deta hai.
- **`"Until 10 pm"` haath se likha hua.** Monday ko ye sahi hai. Sunday ko dukaan 2 pm par band hoti hai, aur log bekaar me aate hain.

## Poora solution

[[code-tabs]]
