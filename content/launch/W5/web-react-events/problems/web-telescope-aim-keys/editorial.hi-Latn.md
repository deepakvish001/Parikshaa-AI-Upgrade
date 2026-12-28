## Idea

Key handler ko event object milta hai, aur hamare kaam ka sab kuch usi me hai. `event.key` key ka naam hai, `event.shiftKey` batata hai ki Shift dabi thi ya nahi, aur `event.target` wo element hai jahan key dabi. Handler pehle poochhta hai "kya ye key meri hai?". Uske baad hi kuch karta hai.

## Kadam dar kadam

**1. Batao ki har arrow ka matlab kya hai.** Ek chhota object chaar `if` se chhota padta hai:

```jsx
const steps = { ArrowRight: [1, 0], ArrowLeft: [-1, 0], ArrowUp: [0, 1], ArrowDown: [0, -1] };
```

**2. Jo keys hamari nahi, unhe chhod do.** Keys bhi clicks ki tarah upar jaati hain, isliye panel field wali keys bhi sunta hai. `event.currentTarget` panel hai, aur field se aayi key ka target koi aur element hota hai.

```jsx
const step = steps[event.key];
if (!step || event.target !== event.currentTarget) return;
```

**3. Page ka khisakna roko, phir chalo.** Browser arrow keys se page scroll karta hai. Hum use rokte hain, sirf apni keys ke liye.

```jsx
event.preventDefault();
const size = event.shiftKey ? 5 : 1;
onMove(step[0] * size, step[1] * size);
```

## Aam galtiyan

- **`preventDefault()` nahi.** Telescope ghoomta hai, aur page uske neeche se khisak jaata hai.
- **Har key par `preventDefault()`.** Tab bhi ruk jaata hai, aur keyboard wala insaan panel se nikal nahi paata.
- **Target nahi dekha.** Note ke arrows telescope ko ghuma dete hain.
- **Sahi lines, galat kram.** `preventDefault()` target dekhne se pehle aa jaaye, to nishana bach jaata hai, par note me caret nahi khisakta.

## Poora solution

[[code-tabs]]
