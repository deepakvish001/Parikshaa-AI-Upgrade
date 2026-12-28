## Idea

Field band karne ke do tareeke hain, aur dono ek cheez nahi hain.

| | Badal sakte hain | Focus aata hai | Bheja jaata hai |
|---|---|---|---|
| `readonly` | nahi | haan | haan |
| `disabled` | nahi | nahi | nahi |

Isliye har field ke baare me do sawaal poocho: kya student ise badal sakta hai, aur kya board ko ye milna chahiye?

## Kadam-kadam

**1. Roll number** pahunchna chahiye, aur students ise copy karte hain. Yaani `readonly`:

```html
<input id="roll" name="roll" type="text" value="0418273" readonly>
```

**2. Exam centre** nahi pahunchna chahiye. Yaani `disabled`. Value page par phir bhi dikhti hai.

**3. Subjects** ek group hai. `<fieldset>` par `disabled` uske andar ka har field switch off kar deta hai, wo bhi jo koi agle saal jodega:

```html
<fieldset class="group" disabled>
```

Sirf pehle `<legend>` ke andar ke fields khule rehte hain, aur yahan legend me sirf text hai.

**4. Exam session** sabse mushkil hai. Ise pahunchna hai, isliye akela `disabled` galat hai. Par `<select>` me `readonly` hota hi nahi: browser us shabd ko chhod deta hai. Value ek hi ho sakti hai, isliye list ki zaroorat hi nahi. Usi `name` wala text field kaam kar deta hai:

```html
<input id="session" name="session" type="text" value="March 2027" readonly>
```

Ek aur sahi tareeka: `<select>` ko bina `name` ke `disabled` rakho, aur `<input type="hidden" name="session" value="March 2027">` jodo.

## Aam galtiyan

- **Roll number par `disabled`.** Page par sahi lagta hai, par board ko correction milta hai aur pata nahi chalta ki kiska hai.
- **`<select>` par `readonly`.** Kuchh nahi badalta: student abhi bhi July chun sakta hai. Checkbox aur radio me bhi `readonly` nahi hota.
- **Exam centre par `readonly`.** Value phir bhi jaati hai.
- **Har subject par alag `disabled`.** Aaj chalta hai. Agla subject jo koi jodega, wo khula rahega.

Dono attributes sirf browser me madad karte hain. Jise thodi jaankari ho wo koi bhi value bhej sakta hai, isliye board ka server roll number dobara jaanche.

## Poora solution

[[code-tabs]]
