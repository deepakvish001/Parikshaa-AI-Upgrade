## Idea

Round state me rakhi ek list hai. React badlav tab dikhata hai jab use doosri list milti hai, purani list badalne par nahi. Isliye har button ek sawaal ka jawab deta hai: poori nayi list kaisi dikhegi? Purani list waisi hi rehti hai. New round ko yahi chahiye, kyunki pehli list `morning` khud hai.

## Kadam dar kadam

**1. Jodna: purane ghar, phir naya.**

```jsx
setHouses([...houses, { id, name, jars: 1 }]);
```

Usse pehle `text.trim()` spaces hatata hai, aur khaali naam par function wahin khatam.

**2. Naye ghar ko apni id do.** List ki sabse badi id plus 1 hamesha khaali hoti hai:

```jsx
const id = Math.max(0, ...houses.map((house) => house.id)) + 1;
```

`0` khaali list ke liye hai.

**3. Badalna: nayi list, jisme ek ghar naya.**

```jsx
setHouses(houses.map((house) => (house.id === id ? { ...house, jars: house.jars + 1 } : house)));
```

Baaki har ghar nayi list me waisa hi jaata hai. Sirf is id wale ki jagah ek copy aati hai, ek jar zyada ke saath.

**4. Nikaalna: baaki sab ko rakho.**

```jsx
setHouses(houses.filter((house) => house.id !== id));
```

**5. New round** bas `setHouses(morning)` hai. Line `#load` `houses` se gini jaati hai, isliye use state nahi chahiye.

## Aam galtiyan

- **`houses.push(…)` aur phir `setHouses(houses)`.** List wahi hai, isliye React ko koi badlav nahi dikhta. Ghar baad me dikhta hai, kisi aur click par.
- **Copy ki hui list me `house.jars += 1`.** List nayi hai, par usme ghar purana hai. New round tak page sahi lagta hai: extra jars ab `morning` me bhi hain.
- **Naam se nikaalna.** Khan naam ke do ghar hon to dono gaye.
- **Id me `houses.length + 1`.** Iyer ko skip karo aur Rao ko jodo: Rao ko id 3 milti hai, jo D'Souza ke paas pehle se hai. Phir ek click dono ko jar deta hai.

## Poora solution

[[code-tabs]]
