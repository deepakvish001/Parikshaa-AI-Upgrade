## Samasya

**Wo months list karo jisme user ne apne average month se zyada kharch kiya.**

## Samasya samjho

Unit ek month hai, ek payment nahi. Har user sirf khud se compare hota hai, aur jis month me koi successful payment nahi wo is average ke liye hai hi nahi.

> **Note:** "Average monthly spend" mahine ke totals ka average hai. Payments par `AVG(amount)` ek alag sawaal ka jawab deta hai: ek payment kitna bada hota hai.

## Hal tak pahuncho

Ek user 200, phir 500, phir 200, phir 700 deta hai, 4 months me har ek me ek payment. **Kyun ye example?** Average month 400 hai aur sirf 500 aur 700 usse upar hain. Ab socho 700 ko 100 ke 7 payments me tod diya. Months wahi rahe, to jawab bhi wahi rehna chahiye, par payments wala average gir jaata.

Isse plan milta hai. `monthly` banao jisme har user aur month ki ek row ho. Phir wo **do baar** use hota hai:

1. `usual` ke input ke roop me, jo har user ke months ka average nikalta hai;
2. un months ki list ke roop me jinhe hum filter karke print karte hain.

CTE ke bina yahi grouping do subqueries me likhni padti, aur ek me fix karke doosri me bhool jaana aasaan hai.

## Code likho

User aur `'%Y-%m'` par group karo, taaki January 2025 aur January 2026 alag rahein. Phir `user_id` par join karke `>` se compare karo.

[[code-tabs]]

## Jaancho aur seekho

Jis user ka ek hi month hai uska average usi month ke barabar hai, isliye kuch list nahi hota. Jo har month barabar kharch karta hai use bhi koi row nahi milti. 31 January ko 23:59:59 wala payment January ka hai. **Time complexity:** `N` payments group karna `O(N log N)` hai; aage ke steps bahut kam rows par chalte hain.
