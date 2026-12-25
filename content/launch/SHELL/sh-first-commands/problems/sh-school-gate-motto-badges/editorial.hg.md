## Samasya

**Zero wala number aur khula text kaise print karein ki shell text ko na badle?**

```text
Input                Output
2                    Roll 007
7 learn and  share   Motto: learn and  share
42 give 100% daily   Roll 042
                     Motto: give 100% daily
```

Pehle student ka roll `7` hai, jo `007` dikhta hai. Motto mein `share` se pehle ke dono spaces bache hain. Doosre motto mein `%` hai, jo saada sign hi rehta hai.

## Samasya samjho

- Line ke pehle space ke baad ka sab kuch motto hai, aur usme lagataar kai spaces ho sakte hain.
- `%` aur backslash motto ke aam letters hain. Jaise andar gaye waise hi bahar aane chahiye.

> **Note:** output line by line compare hota hai, isliye ek space bhi kho jaaye to answer galat hai.

## Hal tak pahuncho

### Example 1: gap aur percent sign wala motto

Roll `3` aur motto `do  50%` lo, jisme do spaces hain. `printf 'Roll %03d\n' "$roll"` se `Roll 003` print hota hai. Phir `echo "Motto: $motto"` poore text ko ek hi argument banakar `echo` ko deta hai, isliye dono spaces aur `%` bina badle pahunchte hain: `Motto: do  50%`.

**Kyun ye example?** isme dono jaal ek saath hain, double space aur percent sign.

### Brute force

Number haath se banao: jab tak teen se chhota hai, aage `0` jodo, phir print karo. Ye sahi hai, par jo kaam shell khud kar sakta hai uske liye loop likhna padta hai, aur har extra line mein galti ka mauka hai.

### Optimal

`printf` apne pehle argument ko pattern ki tarah padhta hai. `%03d` ka matlab hai poora number, kam se kam teen chauda, khaali jagah zero se bhari. Pattern fixed rakho aur single quotes mein rakho. Apna data baad ke arguments mein ya quoted `echo` ke andar do. `$motto` ke aas paas double quotes bash ko use words mein kaatne se rokte hain. Bash mein saada `echo` backslash ko bhi nahi chhedta.

## Code likho

Input padho, `badge` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(total length) hai aur extra space O(length of one line) hai.

Aam galti: `printf "Motto: $motto\n"` likhna. Aasan words par ye chal jaata hai aur pehle hi `%` ya backslash wale motto par toot jaata hai, kyunki ab wo text pattern ban gaya hai.

**Har variable ko quotes mein rakho, aur user ka text printf ke pattern mein kabhi mat daalo.**
