## Idea

`? :` wala chunaav hamesha do me se ek cheez deta hai. Yahan ek hi cheez hai, ya phir kuch bhi nahi. Iske liye JavaScript me `&&` hai: left side false ho to result wahi `false` hai, aur right side dekhi hi nahi jaati. Left side true ho to result right side hai. Aur React `false` ke liye kuch nahi banata.

## Kadam dar kadam

**1. Poora nishaan condition ke peeche rakho.** Sirf uska text nahi, element bhi:

```jsx
{sugarFree && <span className="mark sugar">Sugar-free</span>}
```

`sugarFree` false ho to braces me `false` hai. Page par koi `span` nahi hai, isliye na pill hai, na khaali jagah.

**2. Nuts ke liye bhi wahi, apni alag line me.**

```jsx
{nuts && <span className="mark nuts">Contains nuts</span>}
```

Do sawaal, do lines. Isse chaaron cases apne aap sahi aate hain: dono, sirf sugar-free, sirf nuts, koi nahi.

**3. Dono counters dekho.** Front wale me aisi koi mithai nahi jo sugar-free ho aur jisme nuts na hon. Back wale me hai: Stevia sandesh.

`{nuts ? <span …>…</span> : null}` bhi sahi hai. `null` par bhi kuch nahi banta. `&&` bas chhota hai.

## Aam galtiyan

- **`<span className="mark nuts">{nuts && "Contains nuts"}</span>`.** Sirf text prop par depend karta hai. `span` hamesha rehta hai, aur jalebi par ek khaali bhoori pill dikhti hai.
- **False ke liye `"No"`.** Jis label par `No` aur `No` likha ho, wo customer ko kuch nahi batata. Jo sach nahi hai use yahan chhod dete hain.
- **Ek nishaan doosre ki condition ke andar.** `sugarFree` ko sirf wahan poochoge jahan `nuts` true hai, to sandesh ka nishaan kho jaata hai.
- **Dono ke liye ek lamba `? :`.** `nuts ? … : sugarFree && …` kabhi do nishaan nahi dikha sakta, aur Anjeer roll ko do chahiye.
- **Text me `false`.** `String(nuts)` ya backticks wala text `false` ko paanch letters ka shabd bana deta hai, aur shabd ko React dikhata hai.

## Poora solution

[[code-tabs]]
