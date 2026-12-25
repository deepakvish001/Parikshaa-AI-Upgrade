## Samasya

**ACLS-certified nurses dhoondo jo approved leave par nahi hain aur jinhone team average se kam kaam kiya hai.**

## Samasya samjho

Result mein har nurse ki 1 row hai. Baaki tables us nurse ke baare mein sirf haan ya na wale sawaalon ka jawab deti hain.

> **Note:** Jab koi table sirf filter karti hai aur koi column nahi deti, tab subquery join se safe hai: wo kabhi row repeat nahi kar sakti.

## Hal tak pahuncho

1. Ek nurse jiske paas 2 valid ACLS certificates hain. **Kyun ye example?** Join use do baar deta hai; `IN` ek baar.
2. Ek approved leave row jisme nurse id nahi hai. **Kyun ye example?** `x NOT IN (2, NULL)` kabhi true nahi hota, kyunki SQL saabit nahi kar sakta ki `x` NULL se alag hai.
3. Ek bina certificate wali nurse jiske ghante zyada hain. **Kyun ye example?** Wo phir bhi saari nurses ke average mein ginti hai.

Average ek hi value hai, isliye bracket wali subquery number ki jagah aa sakti hai.

## Code likho

Pehli query `IN`, `NOT IN` aur scalar subquery use karti hai. Doosri `EXISTS` aur `NOT EXISTS`.

[[code-tabs]]

## Jaancho aur seekho

Sample mein average (30 + 36 + 44 + 50) / 4 = 40 hai. Sirf Anita saare 3 rules pass karti hai.

Time complexity mein har table ka ek scan, har `IN` ke liye ek lookup list, aur final sort hai: lagbhag `O((N + C + L) log(N + C + L))`.

**Aam galtiyan:** NULL wale column par `NOT IN`; `certificates` ko join karna; sirf certified nurses ka average lena.

**Aage socho:** har nurse ko apne ward ke average se compare karna ho, to scalar subquery mein ward column aur bahar wali row se link chahiye hoga.
