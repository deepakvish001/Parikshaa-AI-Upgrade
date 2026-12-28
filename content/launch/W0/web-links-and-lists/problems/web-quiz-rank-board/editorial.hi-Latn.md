## Idea

Item ke pehle wala number text nahi hai. Use browser ginta hai. Ginti galat ho to number type mat karo: list ko batao ki kaise ginna hai. Phir beech me naya item aaye, to baad ke saare numbers khud khisak jaate hain.

## Kati hui list

Har `<ol>` sirf apne items ko jaanta hai. Tea break ke baad ek naya shuru hota hai, isliye wo phir se 1 kehta hai. Use bas `start="4"` chahiye. 5 khud aa jaata hai.

## Ulti ginti

`reversed` neeche ginta hai, aur 1 par khatam hota hai. Isliye browser items ki ginti se shuru karta hai: teen items se 3, 2, 1 bante hain. Par yahan prize 2 aur 1 list me hain hi nahi. Isliye hume batana padta hai ki kahan se shuru karna hai:

```html
<ol reversed start="5">
```

`reversed` sirf numbers badalta hai. Items usi order me rehte hain jisme tumne likhe.

## Do schools, ek rank

| Paanch `<li>` me kya likha | Browser kya dikhata hai |
|---|---|
| koi `value` nahi | 1, 2, 3, 4, 5 |
| teesre par `value="2"` | 1, 2, 2, 3, 4 |
| aur chauthe par `value="4"` | 1, 2, 2, 4, 5 |

Beech wali line hi jaal hai. Browser ko points ke baare me kuch nahi pata. `value` ke baad wo bas ek jod deta hai, isliye Teesta School ko rank 3 mil jaata, jabki teen schools usse aage hain. `reversed` list me agle item ko `value` se ek **kam** milta hai.

## Aam galtiyan

- **`start` me pehli list ka aakhri number.** `start="3"` se 3 do baar dikhta hai. `start` is list ke *pehle item* ka number hai.
- **Akela `reversed`.** Poori list ke liye theek, par jab kuch items list me na hon tab galat.
- **Items ko haath se ulta karna.** `start="3"` ke saath items ulte rakho, to numbers 3, 4, 5 chalte hain, aur sabse bada prize sabse pehle bulaya jaata hai.
- **`<li>` ke andar type kiye hue numbers.** Tab page do numbers dikhata hai, `2. 2. Nilgiri School`.

## Poora solution

[[code-tabs]]
