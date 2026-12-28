## Idea

Dono properties sirf ye badalti hain ki box **kaise paint** hota hai. Na kuch hilta hai, na koi size badalta hai: kone gol kat jaate hain, aur card ke peeche shadow ban jaati hai.

## Kadam-kadam

**1. Card ke kone.** Ek length chaaron ko gol karti hai:

```css
.card {
  border-radius: 24px;
}
```

Har kone par browser ek chauthai circle bithata hai jiska radius 24 pixels hai.

**2. Gol photo.** Har kone ko side ka aadha hissa de do. Tab chaaron chauthai circle aapas me mil jaate hain, koi seedha kinara nahi bachta, aur square circle ban jaata hai:

```css
.photo {
  border-radius: 50%;
}
```

Pehla photo 176 pixels chauda hai, Nani wala 248. Percentage har box ke liye naye sire se nikaala jaata hai, isliye ek hi rule dono par sahi baithta hai. Sunehra border apne aap golai ke saath mudta hai.

**3. Shadow.** Line ko left se right padho: side, neeche, blur, rang.

```css
box-shadow: 0 12px 32px rgba(5, 45, 50, 0.5);
```

Roshni upar se aati hai, isliye shadow neeche jaati hai, side me nahi. Blur uska kinara naram karta hai, aur aadhe gehre rang ke peeche se page dikhta rehta hai.

## Aam galtiyan

- **Pixels me aadha size.** `88px` pehle photo ko gol kar deta hai. Nani ke photo ko 124 chahiye, isliye 88 par wo bas naram konon wala square rehta hai.
- **`.photo` ki jagah `img`.** Dak ticket bhi ek tasveer hai, aur uske kone bhi gol ho jaate.
- **Pehli do lengths ulti.** `12px 0` shadow ko right me dhakel deta hai.
- **Blur nahi likha.** `0 12px` aur ek rang likhna chalta hai, par card ke neeche ek sakht patti ban jaati hai.

## Poora solution

[[code-tabs]]
