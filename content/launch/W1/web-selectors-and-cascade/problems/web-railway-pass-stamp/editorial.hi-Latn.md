## Idea

Jab do rules ek hi element par ek hi property lagate hain, to jeet sirf ek sakta hai. Browser andaza nahi lagata, wo ginta hai. Isliye kuch bhi badalne se pehle jeetne wale ko dhoondho aur dono taraf ginti karo.

## Kadam-kadam

Ginti ko teen numbers me likho: ids, classes, tags.

| Muqabla | Haara | Jeeta |
|---|---|---|
| Stamp | `.expired` hai 0, 1, 0 | `#passes .stamp` hai 1, 1, 0 |
| Tag | `.first` hai 0, 1, 0 | `.tag` hai 0, 1, 0, par baad me |
| Note | `main ul li article p em` hai 0, 0, 6 | `.note em` hai 0, 1, 1 |

**1. Stamp.** Jeetne wale me ek id hai, isliye hume bhi ek chahiye. `#passes .expired` hai 1, 1, 0. Ab dono barabar hain, aur `style.css` baad me aata hai:

```css
#passes .expired {
  color: rgb(176, 26, 40);
}
```

**2. Tag.** Selector me koi galti nahi hai. Dono barabar hain, isliye faisla kram karta hai. `.first` wala rule `.tag` wale rule ke neeche le jao: pehle wo jo sab ke liye sach hai, phir khaas case.

**3. Note.** Chhah tags taakatwar lagte hain, par numbers left se right milaye jaate hain, aur ek class kitne bhi tags se jeet jaati hai. `.note em` chhota hai, `base.css` ke rule ke barabar hai, aur baad me aata hai.

## Aam galtiyan

- **`!important`.** Aaj jeet jaata hai. Phir agle insaan ko bhi wahi chahiye, aur jald hi ginti kisi ke kaam ki nahi rehti.
- **`.pass .stamp.expired`.** Ye 0, 3, 0 hai. 1, 1, 0 ke saamne ye pehle hi number par haar jaata hai.
- **`#passes .stamp` ko laal karna.** Ye jeetta hai, par valid passes par bhi. Wo class rakho jo batati hai ki stamp laal kyun hai.
- **Doosre pass ko uski jagah se chunna.** Renew hone ke baad bhi wo laal rehta hai.

Browser ke developer tools me haari hui line kati hui dikhti hai. Pehle wahin dekho.

## Poora solution

[[code-tabs]]
