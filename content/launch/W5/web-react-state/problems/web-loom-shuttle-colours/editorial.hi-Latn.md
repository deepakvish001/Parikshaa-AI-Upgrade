## Idea

State component ki ek **copy** ki hoti hai. `Shuttle` ek baar likha gaya hai, par page par teen baar khada hai. State `Shuttle` ke andar ho to React teen values rakhta hai, har copy ki ek. Starter me state `Loom` me hai. `Loom` ek hi hai, isliye sabka dhaaga bhi ek hi hai.

## Kadam dar kadam

**1. State ko us hisse me le jao jiski wo hai.** Is shuttle par kaunsa dhaaga hai, ye sawaal shuttle ka hai:

```jsx
function Shuttle({ name }) {
  const [thread, setThread] = useState("");
```

**2. `Loom` ko sirf list banane do.** Ab use kuch yaad nahi rakhna:

```jsx
<Shuttle key={shuttle.id} name={shuttle.name} />
```

Props `thread` aur `onPick` hat gaye. Naya shuttle ek nayi copy hai, isliye wo bina kisi madad ke `""` se shuru hota hai.

**3. Doosre click par dhaaga utaaro.** Click kiye colour ko dhaage se milao:

```jsx
onClick={() => setThread(colour === thread ? "" : colour)}
```

`aria-pressed={colour === thread}` ko apni alag state nahi chahiye. Wo dhaage se nikalta hai, isliye zyada se zyada ek button pressed hota hai.

## Aam galtiyan

- **Component ke bahar `let`.** Saari copies use baant leti hain. Kuch der page sahi lagta hai, kyunki sirf click wala shuttle dobara banta hai. Ek shuttle jodo, aur sab aakhri colour par kood jaate hain.
- **Har button me state.** Ab button ko apne padosiyon ka pata nahi, aur `Gold` chunne ke baad bhi `Red` pressed rehta hai.
- **`Loom` me object, naam ke hisaab se.** `Spare shuttle` naam ke do shuttles ek hi dhaaga baant lete hain. `id` ke saath ye chal jaata.
- **Doosra click bhool gaye.** Akela `setThread(colour)` dhaaga kabhi nahi utaarta.

## Poora solution

[[code-tabs]]
