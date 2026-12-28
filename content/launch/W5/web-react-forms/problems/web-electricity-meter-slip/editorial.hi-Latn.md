## Idea

Number field ki ek haalat aisi hai jo koi number nahi bata sakta: wo khaali hai. Agar sirf number rakhoge to khaali field ke liye bhi ek number chunna padega, aur 0 to naye meter ne le rakha hai. Isliye field ka text rakho. Use number me wahin badlo jahan hisaab karte ho.

## Kadam dar kadam

**1. Dono text rakho.** `""` ka matlab hai ki kuch likha nahi hai.

```jsx
const [last, setLast] = useState("");
const [present, setPresent] = useState("");
```

**2. Poochho ki kuch baaki to nahi.** Ye sawaal text ka hai, isliye `"0"` khaali nahi hai.

```jsx
const empty = last === "" || present === "";
```

**3. Ab hisaab karo.**

```jsx
const units = Number(present) - Number(last);
const ready = !empty && units >= 0;
```

`Number("0450")` 450 hota hai, isliye aage ke zeros se nuksaan nahi. Jab tak field khaali hai, `units` me aisa number hai jiska koi matlab nahi. Koi baat nahi, kyunki `ready` true na ho to use koi dikhata hi nahi.

**4. Note chuno.** Pehle khaali fields ka sawaal poochho. Warna khaali present reading 0 gini jaayegi, aur slip kahegi ki wo last se kam hai.

**5. Number dikhao ya dash.**

```jsx
{ready ? units : "–"}
```

## Aam galtiyan

- **`setLast(Number(event.target.value))`.** `Number("")` 0 hota hai. Tum field khaali karte ho aur usme 0 kood aata hai.
- **Khaali fields ka sawaal hi nahi.** Kisi ne reading likhi bhi nahi aur slip `0` units aur `₹50` keh deti hai.
- **`!Number(last)`.** Ye khaali field ke liye true hai, par 0 ke liye bhi. Naye meter ko slip kabhi nahi milti.
- **Do texts par `present < last`.** Text ek ek letter karke milaaye jaate hain, jaise dictionary me. `"1020"` pehle aata hai `"980"` se, kyunki 1, 9 se pehle hai. Jab tak dono readings me barabar digits hain sab theek chalta hai, isliye galti der se dikhti hai.

## Poora solution

[[code-tabs]]
