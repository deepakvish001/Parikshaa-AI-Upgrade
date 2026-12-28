School ke tiffin par lage naam ke labels me saans lene ki jagah nahi hai: shabd kagaz ke kinare se chipke hain, aur kagaz dabbe ke ek kinare se doosre kinare tak phaila hai.

Page ka har tag ek **box** hai jiske chaar hisse hain, andar se bahar ki taraf:

1. **content**: yahan, shabd
2. `padding`: border ke andar ki jagah; box ka background use bhar deta hai
3. `border`: padding ke chaaron taraf ek line
4. `margin`: border ke bahar ki jagah; wahan box ke peeche ki cheez dikhti hai

**`style.css` me har `.label` ko ye teen do:**

| Property | Chaaron taraf |
|---|---|
| `padding` | `16px` |
| `border` | `4px` moti, `solid`, `rgb(178, 38, 30)` |
| `margin` | `20px` |

- Ek hi length chaaron taraf lagti hai. `px` yaani pixel, screen ka ek chhota sa kadam.
- `border` ek hi line me teen values leta hai, beech me space ke saath: kitni moti, kaisi line, kaunsa rang. `solid` yaani bina tooti line.
- **Bring the water bottles** dabane par aur labels aate hain. Wo bhi aise hi dikhte hain.
- Dabbe, aur shabdon ke apne size, jaise hain waise hi rehte hain.

Jaise, "Asha Kulkarni" laal line se 16px door hai, aur us line ke chaaron taraf 20px steel dikhta hai.
