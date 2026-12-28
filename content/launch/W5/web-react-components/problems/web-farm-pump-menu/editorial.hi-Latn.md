## Idea

Menu ke do sawaal hain: kya wo khula hai, aur focus kis item par hai? Ek hi state dono ka jawab deti hai. `active` us item ki jagah hai jis par focus hai, ya `null` jab menu band hai. Isliye dono jawab kabhi alag nahi ho sakte.

## Kadam dar kadam

**1. Focus drawing ke baad.** `setActive(0)` ke turant baad menu abhi page me nahi hai, isliye focus karne ko kuch hai hi nahi. Effect tab chalta hai jab wo aa chuka ho:

```tsx
useEffect(() => {
  if (active !== null) menu.current?.querySelectorAll<HTMLElement>(".item")[active]?.focus();
}, [active]);
```

Arrows sirf `active` badalte hain. Baaki kaam effect karta hai.

**2. Bahar tabhi suno jab khula ho.**

```tsx
document.addEventListener("pointerdown", onPointerDown);
return () => document.removeEventListener("pointerdown", onPointerDown);
```

Page ka listener component ke saath nahi jaata. Lautaya hua function use hata deta hai jab menu band hota hai, aur tab bhi jab pump hataya jaata hai. "Bahar" matlab `root` ke bahar, jisme button aur menu dono hain.

**3. `Enter` alag case hai.** Button par browser `Enter` aur `Space` ko click bana deta hai. `Run every day` me dono alag hain, isliye hum `Enter` ko `keydown` par sambhalte hain aur `preventDefault` se click rok dete hain. `Space` click hi rehta hai.

**4. `Tab` ko `preventDefault` nahi chahiye.** Hum menu band karke focus button par rakhte hain. Phir browser apna aam kadam leta hai, button se agle element par.

**5. Pehle band karo, phir kaam.** `close()` `onSelect()` se pehle aata hai. Isliye jab `Remove pump` par page focus hilata hai, to aakhri baat page ki hoti hai.

## Aam galtiyan

- **Sirf menu ko andar maanna.** Khule menu ka button dabane par menu band hota hai, aur uske baad wala click use phir khol deta hai.
- **Har choice par band karna.** Jise do cheezein badalni hain use menu do baar kholna padta hai.
- **Item par `disabled`.** Wo focus nahi le sakta, isliye arrows uske pehle atak jaate hain, aur kisi ko pata nahi chalta ki wo action hai.
- **Listener jo reh jaata hai.** `Remove pump` ke baad bhi wo chalta hai, use `root` nahi milta, aur agle click par error aata hai.

## Poora solution

[[code-tabs]]
