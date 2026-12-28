## Idea

Is page par kuch bhi likhte waqt fields ke peeche nahi chalta. Unki values tabhi kaam aati hain jab form bheja jaata hai. Isliye browser unhe rakhe, jaise wo hamesha rakhta hai, aur hum usi waqt sab ek saath padh lein. State sirf passes ki list hai.

## Kadam dar kadam

**1. Har field ko pehli value do.** `defaultValue` shuru me field bharta hai aur phir use insaan par chhod deta hai.

```jsx
<select id="day" name="day" defaultValue="Saturday">
```

**2. Form ko suno, button ko nahi.** Button aur Enter dono se `submit` hota hai. Isliye form par ek `onSubmit={makePass}` dono ko pakad leta hai.

**3. Page ko rakho, aur fields padho.**

```jsx
event.preventDefault();
const form = event.currentTarget;
const { visitor, city, day } = Object.fromEntries(new FormData(form));
```

Pehli line na ho to browser khud form bhejta hai aur page dobara load karta hai. `FormData` har us field ko jama karta hai jiska `name` hai, aur `Object.fromEntries` usse ek aam object banata hai.

**4. Pass ko nayi list me jodo.**

```jsx
setPasses([...passes, `${visitor}, ${city}, ${day}`]);
```

**5. Agle visitor ke liye taiyaar ho jao.**

```jsx
form.reset();
form.elements.visitor.focus();
```

`reset()` har field ko uske `defaultValue` par le jaata hai. `type="reset"` wala button yahi kaam hamare kisi code ke bina karta hai.

Har field ki apni state se bhi kaam chalta hai. Tab wapas jaane ka raasta khud likhna padta hai.

## Aam galtiyan

- **`onChange` ke bina `value="Nagpur"`.** React field ko usi text par pakde rakhta hai, aur koi doosri city likh nahi sakta.
- **Kaam button ke `onClick` par.** Button form ko na bheje to Enter se kuch nahi hota. Lambi line wala volunteer Enter hi dabayega.
- **Focus bhool jaana.** Form taiyaar dikhta hai, par focus ab bhi button par hai. Agla naam kahin nahi jaata.

## Poora solution

[[code-tabs]]
