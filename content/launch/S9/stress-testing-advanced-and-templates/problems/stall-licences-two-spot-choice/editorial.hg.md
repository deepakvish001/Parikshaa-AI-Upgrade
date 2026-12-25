## Samasya

**Vendors chuno aur har ek ko uske do me se alag spot do, taaki kul fee sabse badi ho.**

```text
Input    Output
4 5      30
1 2 10
2 3 9
1 3 8
1 2 7
3 4 3
```

Fee 10, 9 aur 8 wale teen spots par triangle banate hain aur unhe bhar dete hain. Fee 7 fit nahi hota, aur fee 3 chautha spot leta hai.

## Samasya samjho

- Vendor do spots ke beech ek edge hai; `u = v` ek loop hai.
- Seating har chune edge ko apna alag end point deti hai.
- Naya vendor laate waqt purane vendors ko shift kar sakte ho.

> **Note:** Vendors shift ho sakte hain, isliye har ek ko turant ek spot par fix karne se paisa chhoot jaata hai.

## Hal tak pahuncho

### Example 1: shift hone wali chain

Do spots par vendors (1,2,9) aur (1,1,5). Pehle ko spot 1 par bithane se doosra ruk jaata hai. Pehle ko spot 2 par le jao to dono aa jaate hain, 14.

**Kyun ye example?** Seedha greedy zyadatar random inputs par sahi hota hai aur sirf aisi shift par fail hota hai.

### Brute force

Har vendor ko na lo ya dono me se ek spot par, bhare spots par memo ke saath. Das spots tak yahi sach batata hai.

### Optimal

Edges ka set tabhi baith sakta hai jab har component me edges nodes se zyada na hon. Aise sets par value se greedy chalta hai. Fee se sort karo. Union-find se components jodo aur har ek me cycle hai ya nahi rakho. Cycle wale component ke andar ka edge mana karo, aur do cycle wale components ko mat jodo.

## Code likho

Input padho, `bestFees` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:stall-licences-two-spot-choice-run]]

Time complexity O(m log m) hai aur extra space O(n + m) hai.

Aam galti: cycle flag ko naye root tak na le jaana.

**"Do me se ek slot" ek graph hai jisme har component me ek cycle ho sakta hai.**
