## Idea

List badalti hai to React nayi rows ko purani rows se milata hai. Bina `key` ke wo sirf jagah dekh sakta hai: pehli row pehli hi rehti hai. Wo usme naya naam likh deta hai, par jo text Ramdin ne likha wo field ka hai, aur field apni jagah par hi rehta hai. `key` har row ko ek naam deti hai. Phir React row 42 ko dobara dhoondh leta hai, wo ab jahan bhi ho, aur uska field saath aata hai.

## Kadam dar kadam

**1. Aisa naam dhoondho jo pair ka apna ho.** Wo badalna nahi chahiye, aur kisi doosre pair ka bhi nahi hona chahiye. Wo hai `pair.id`.

**2. Use sabse baahar wale element par lagao**, jo `map` return karta hai. Yahan wo `li` hai:

```jsx
{pairs.map((pair) => (
  <li key={pair.id}>
    <PairCard pair={pair} />
  </li>
))}
```

React `ol` ke children ko milata hai, aur wo `li` elements hain. Isliye naam unhe chahiye.

**3. Khaali line.** Koi na ho to pehle hi return karo:

```jsx
if (pairs.length === 0) {
  return <p className="empty">No pair is waiting</p>;
}
```

## Aam galtiyan

- **`PairCard` par key.** `li` elements ab bhi jagah se chalte hain. Pehle `li` ko andar doosre naam ka card milta hai, wo purana card phenk kar naya banata hai. Ab note galat nahi hai, gayab hai.
- **`key={index}`.** Ye phir se jagah hi hai, bas likh di gayi hai. Pehla pair jaane ke baad Brown sandals ki key 0 hai aur unhe Red heels ka field milta hai.
- **Khaali line ka text nahi.** Khaali array par `map` kuch nahi deta, isliye page toota hua lagta hai.

## Poora solution

[[code-tabs]]
