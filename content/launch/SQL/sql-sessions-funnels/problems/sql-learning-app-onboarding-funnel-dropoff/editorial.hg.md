## Samasya

**Batao kitne learners har onboarding step tak sahi order mein pahunche, aur kitne wahin ruk gaye.**

## Samasya samjho

Chaaron events hona kaafi nahi: woh order mein aur ek hi session ke andar hone chahiye. Par beech mein noise aur repeats chalte hain, isliye lagataar rows bhi nahi maang sakte.

> **Note:** Har step ka pehla time compare karna galat hai. `signup` se pehle wala `pick_goal` uske baad wale sahi event ko chhupa dega.

## Hal tak pahuncho

Events lo `pick_goal`, `signup`, `pick_goal`, `first_lesson`. **Kyun ye example?** Pehla `pick_goal` bahut jaldi hai aur use chhodna hai, phir bhi learner step 3 tak pahunchta hai. Rule hai "step k − 1 mil chuka, uske **baad** ka pehla step k".

Toh:

1. Har learner ke events number karo aur sessions mein kaato.
2. `s1` har session ka pehla `signup` hai.
3. `s2` woh pehla `pick_goal` hai jiska row number `s1` se bada ho, aur aage bhi aise hi.
4. Deepest step har learner ke saare sessions ka maximum hai.

Har baar sabse pehla match lena safe hai, kyunki isse aage ke steps ke liye sabse zyada jagah bachti hai.

## Code likho

Chaar steps ki fixed list ke against LEFT JOIN se gino, taaki jis step tak koi nahi pahuncha woh bhi 0 dikhaye.

[[code-tabs]]

Doosra approach window `MIN` se chaaron positions aage le jaata hai, bina joins ke.

## Jaancho aur seekho

Theek 30 minute ka gap, ek second mein do events, aisa restart jo aage jaaye aur khaali table check karo. **Time complexity:** `N` events ke liye sorting `O(N log N)` hai; har step join har learner aur session ki ek row dhoondhta hai.
