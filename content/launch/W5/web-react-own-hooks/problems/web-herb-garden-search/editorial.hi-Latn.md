## Idea

Hook ke paas do values hain: ek jo har baar andar aati hai, aur ek jo wo bahar deta hai. Doosri ko yaad rakhna padta hai, isliye wo state hai. Timer pehli ko doosri me le jaata hai. Timer React ke bahar rehta hai, isliye ye sach me effect ka kaam hai, aur jo effect kuch shuru karta hai use khatam bhi karna hota hai.

## Kadam dar kadam

**1. Jo bahar jaata hai use yaad rakho.** `useState(value)` pehli value leta hai, isliye pehli baar koi intezaar nahi.

**2. Har badlav ke baad intezaar shuru karo, aur pichhla khatam.**

```tsx
const timer = setTimeout(() => setSettled(value), ms);
return () => clearTimeout(timer);
```

Effect ke dobara chalne se pehle React clean-up chalata hai. Ek shabd ke paanch letters par paanch timers shuru hote hain aur chaar ruk jaate hain. Component page se jaaye to aakhri bhi ruk jaata hai. Bulane wale ko ye sab jaanna nahi padta: hook apni safai khud karta hai.

**3. Effect jo padhta hai wo likho.** Yaani `[value, ms]`. Bed badalne se page dobara banta hai, par text wahi hai, isliye uska intezaar chalta rehta hai.

**4. Khaali text ko jaane do.** Usi effect me `""` bina timer ke state me jaata hai. Usse pehle wala timer tab tak ruk chuka hai.

**5. Type ko khula rakho.** `<T>` ke saath text se text milta hai aur number se number. Page ko koi `as` nahi chahiye.

## Aam galtiyan

- **Clean-up nahi hai.** Saare timers poore ho jaate hain. Panel `Asked: t`, `Asked: tu` aur aage bhi kehta hai: har letter poochha jaata hai, bas der se.
- **Khaali text bhi rukta hai.** Field khaali hai aur purane herbs ek second aur khade rehte hain.
- **`if (!value)`.** `0` bhi false hai, isliye gardener seedlings ki taraf daudta hai jabki tum wahan se bas guzar rahe ho.
- **Sirf bahar jaane wala raasta badla: `value === "" ? value : settled`.** State me ab bhi `tulsi` hai. Naya letter likho, aur intezaar poora hone tak purane herbs wapas aa jaate hain.

## Poora solution

[[code-tabs]]
