## Idea

Form ko rokna, sahi field dikhana aur message dena browser ko pehle se aata hai. Use bas **tumhara** rule nahi pata. `setCustomValidity(text)` use batata hai: koi bhi text matlab "ye field galat hai", aur khaali text matlab "meri taraf se koi shikayat nahi".

## Kadam-kadam

**1. Message nikaalo.** Ya to message hai, ya wo `""` hai:

```js
const filled = account.value !== "" && again.value !== "";
const message = filled && account.value !== again.value ? "The two account numbers are not the same" : "";
```

Khaali field alag number nahi hai. Wahan `required` kaam karta hai.

**2. Browser ko har baar batao.**

```js
again.setCustomValidity(message);
```

Iske aas-paas koi `if` nahi hai. Yahi ek line error lagati bhi hai aur wapas bhi leti hai.

**3. Dono fields ko suno.** Insaan kisi ko bhi sudhaar sakta hai, isliye `compare` dono ke `input` par chalta hai. Paste kiya number bhi `input` deta hai.

**4. Bhejo.** `submit` tabhi aata hai jab har field valid ho. Isliye listener ko apni jaanch nahi chahiye. `slice(-4)` aakhri chaar digits leta hai.

## Aam galtiyan

- **Sirf doosre field par nazar.** Pehla number sudhaar diya, dono ek jaise hain, aur page ab bhi kehta hai ki nahi hain.
- **Message kabhi khaali nahi kiya.** Doosra number type hote waqt pehle se alag hota hai. Wahi purana error laga rehta hai, isliye sahi form bhi atak jaata hai.
- **Dono taraf `Number(...)`.** `0012345678901` aur `12345678901` barabar ho jaate hain. `123456789012345678` aur `123456789012345679` bhi, kyunki itne bade JavaScript number exact nahi hote. Account number digits se bana text hai.
- **`submit` par lagana.** Tab tak der ho chuki hai: browser jaanch kar chuka hai. Upar se agli sahi koshish ko purana message rok deta hai, aur use hatane ke liye `submit` kabhi aata hi nahi.

## Poora solution

[[code-tabs]]
