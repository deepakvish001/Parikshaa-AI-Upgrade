`n` boxes ek tree banate hain: boxes `2i` aur `2i + 1` (jab ye number `n` se bade na hon) box `i` ke **neeche** hain, aur box `1` sabse upar hai. **Ye dono box i se bhaari hain**. Saare wazan alag hain. Aur koi rule nahi: ek taraf ka bahut neeche wala box doosri taraf ke upar wale box se halka ho sakta hai.

`ask(i)` box `i` ka wazan batata hai. **`k` sabse halke boxes ke wazan badhte order me batao.** `ask` ko zyada se zyada `2k - 1` baar call kar sakte ho; ek aur call par `Too many questions` print hota hai aur program ruk jaata hai.

Function `lightestBoxes(n, k)` likho (Python aur C me: `lightest_boxes`).
