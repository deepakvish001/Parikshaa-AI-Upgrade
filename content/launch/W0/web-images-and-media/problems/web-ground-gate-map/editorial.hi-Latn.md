## Idea

`<img>` ke paas `alt` hota hai. Page me likhe `<svg>` ke paas nahi hota, isliye screen reader ko bas bikhri hui shapes aur akshar milte hain. Har drawing par ek hi sawaal poocho: **kya ye aisi baat batati hai jo aas-paas ke shabd nahi batate?** Haan, to use naam chahiye. Nahi, to use chup rehna chahiye.

## Kadam-kadam

**1. Drawing jo kuch batati hai.** `role="img"` reader se kehta hai ki saari shapes ko ek hi picture maano. Phir naam batata hai ki picture kya keh rahi hai:

```html
<svg class="map" role="img" aria-labelledby="day-title" viewBox="0 0 480 380">
  <title id="day-title">Day match: Gates A and C are open</title>
  ...
</svg>
```

`<svg>` par `aria-label="Day match: Gates A and C are open"` likhna yahi kaam ek line me kar deta hai. Chhota sa fark: zyadatar browsers me `<title>` mouse le jaane par tooltip bhi dikhata hai.

**2. Do naksha, do id.** `aria-labelledby` us `id` ko poore page me dhoondhta hai, sirf apne `<svg>` ke andar nahi. Agar dono titles ki id `map-title` hai, to dono naksha pehla wala hi paate hain. Tab raat ka naksha logon ko din ke gate par bhej deta hai. Isliye ids alag hain: `day-title` aur `night-title`.

**3. Drawing jo bas sajawat hai.** Arrow "Way from the station" ke bagal me hai. `aria-hidden="true"` use screen reader se hata deta hai, screen par rehne deta hai.

**4. Drawing jiske siva kuch nahi.** Phone apne link me akela hai, yaani link ka koi naam hi nahi. Naam link par likho, aur drawing ko chhupa do:

```html
<a class="call" href="tel:0002468" aria-label="Call the ticket office"><svg aria-hidden="true" ...></svg></a>
```

Naam ye batata hai ki link kya karta hai, ye nahi ki picture kaisi dikhti hai.

## Aam galtiyan

- **Copy, paste, wahi id.** Page theek dikhta hai, kahin laal nahi hota, isliye kisi ka dhyaan nahi jaata.
- **Naam hai, role nahi.** Tab kuch readers naam chhod dete hain, ya ek-ek shape par jaate hain.
- **Arrow ka sirf title hatana.** Drawing wahin hai, aur kuch readers us par ruk kar "image" ya "group" bolte hain.
- **Naksha par `aria-hidden`.** Phir khule gate wapas raaz ban jaate hain.

## Poora solution

[[code-tabs]]
