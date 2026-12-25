## Samasya

**Har learner ko har month ka status do: new, retained, reactivated ya churned.**

## Samasya samjho

`churned` aise month ko batata hai jisme us learner ka **koi** data hi nahi, isliye `study_log` par koi `GROUP BY` use bana nahi sakta. Pehle woh month banana padta hai.

> **Note:** 0 ya NULL minutes wali row activity nahi hai. Sabse pehle use filter karo, calendar ki limits se bhi pehle.

## Hal tak pahuncho

Ek learner lo jo January mein padhta hai aur phir April mein. **Kyun ye example?** Isme har rule lagta hai: January mein `new`, February mein `churned`, March mein kuch nahi, April mein `reactivated`. Jo query sirf learner ki pichhli active row dekhti hai woh April ko retained bol degi.

Plan:

1. `active`: har learner aur month ki ek row.
2. `months`: pehle active month se aakhri tak recursive calendar.
3. `grid`: har learner ke saath uske pehle month se saare months, `active` se LEFT JOIN.
4. Grid par `LAG` pichhle month ka flag deta hai.

## Code likho

Month ko month ki pehli tareekh ke roop mein rakho, taaki saal kabhi na khoye aur `date(m, '+1 month')` December ke paar bhi chale. Phir sirf woh rows rakho jahan learner abhi active hai ya pichhle month tha.

[[code-tabs]]

Doosre approach ko grid nahi chahiye: active months ko label karo, aur jis active month ke baad agla month active nahi, uske agle month par ek `churned` row jodo.

## Jaancho aur seekho

Aisa month test karo jisme kisi ne nahi padha, December se January ka step aur NULL minutes wala app-open. **Time complexity:** log ko group karna `R` rows ke liye `O(R log R)` hai; grid zyada se zyada learners gunaa months ki hai, ek baar sort hoti hai.
