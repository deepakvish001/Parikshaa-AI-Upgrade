## Samasya

**Saare orders ke liye kam se kam counters batao, jab kind badalne se pehle counter dhona padta hai.**

```text
Input     Output
4 5       2
0 10 1
2 12 1
13 20 1
15 18 2
```

Do orders ek saath chalte hain, to do counters chahiye, aur baad ke do orders unhi par aa jaate hain.

## Samasya samjho

- `s`, `e` aur `g` order ka start, end aur kind hain.
- `c` tabhi lagta hai jab kind badle.
- Khaali counter ko sirf uski aakhri kind se farak padta hai.

> **Note:** Orders kisi bhi kram me aate hain, isliye unhe start se sort karo.

## Hal tak pahuncho

### Example 1: ek hi kind ke do free counters

Maan lo `c` 4 hai. Kind 1 ke counters 6 aur 8 par free hote hain. 9 wala kind 1 order 8 wala counter leta hai. Phir 10 wala kind 2 order 6 wala counter le sakta hai, jo 10 tak dhul gaya. Agar pehla order 6 wala leta, to doosra counter 12 par taiyaar hota.

**Kyun ye example?** Isse dikhta hai ki ek hi kind ke counters me bhi chunaav ka farak padta hai.

### Brute force

Har order ke liye har chal sakne wala counter aazmao. Ye sahi hai par exponential badhta hai, to karib das orders tak hi chalta hai.

### Optimal

Orders par start time ke kram se chalo. Jo counter kam se kam `c` minute se khaali hai wo saaf counter jaisa hai: use common pool me daalo. Jo kam time se khaali hai wo sirf apni kind le sakta hai, isliye uski keemat sabse kam hai aur wo pehle use hota hai. Unme sabse naya sabse der tak bandha rahega, to use hi kharch karna best hai. Dono na ho to naya counter kholo. Start aur end ki do sorted lists aur har kind ka ek stack kaafi hai.

## Code likho

Input padho, `fewestCounters` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:sweet-counters-washed-between-run]]

Time complexity O(n log n) hai aur extra space O(n) hai.

Aam galti: queue ki tarah wo counter lena jo sabse pehle free hua tha.

**Wo resource pehle kharch karo jo aage kam requests ke kaam aa sakta hai.**
