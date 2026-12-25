## Samasya

**Bikhri comma sheet ki rows aur columns badlo, aur har khaali jagah par dash lagao.**

```text
Input            Output
3                name,asha,ravi
name,Mon,Tue     Mon,idli,poha
asha,idli,dosa   Tue,dosa,upma
ravi,poha,upma
```

Output ki pehli line teeno rows ka pehla cell jama karti hai, aur aage bhi aise hi.

## Samasya samjho

- `-F,` khaali cells ko bachata hai: do commas ek saath matlab ek khaali field.
- Output lines ki ginti sabse lambi row se hai, aakhri row se nahi.
- Sirf khaali ya gayab cells `-` bante hain.

> **Note:** POSIX awk mein asli two-dimensional array nahi hota. `cell[i, j]` dono numbers ko jodkar ek key banata hai.

## Hal tak pahuncho

### Example 1: Do rows wali dukaan

Rows `x,0` aur `y` hain. Width 2 hai. Line 1 mein `x` aur `y`. Line 2 pehli row se `0` leti hai; doosri row mein wahan kuch nahi, to line `0,-` banti hai.

**Kyun ye example?** Ek hi column mein zero bhi hai aur khaali jagah bhi.

### Brute force

Har column ke liye `cut -d, -f j` chalana sheet ko baar baar padhta hai aur bahut processes banata hai.

### Optimal

Har row ek baar padho, har field ko row aur column ke naam par rakho, aur sabse bada `NF` yaad rakho. `END` mein bahar wala loop columns par aur andar wala rows par chalta hai. Pehle cell ko chhod har cell se pehle comma jodo. Jo cell store hi nahi hua wo khaali text padha jaata hai, isliye `v == ""` dono tarah ki khaali jagah pakad leta hai.

## Code likho

Input padho, `turn` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(r * W) hai aur extra space O(r * W) hai.

Aam galti: `if (!v)` chhota lagta hai par `0` ko bhi badal deta hai, kyunki awk use false maanta hai.

**Grid store karo, sabse chaudi row yaad rakho, aur khaali string se compare karo.**
