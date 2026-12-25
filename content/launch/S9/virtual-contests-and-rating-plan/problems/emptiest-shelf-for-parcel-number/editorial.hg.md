## Samasya

**Har parcel number t ke liye wo shelf batao jise wo milta hai, jab parcel hamesha sabse khaali shelf par jaata hai.**

```text
Input   Output
3 3     2 2 3
3 1 2
1 2 3
```

Shelf 2 akeli unchai 1 par hai aur parcel 1 leti hai. Phir shelves 2 aur 3 unchai 2 par hain aur baari-baari leti hain.

## Samasya samjho

- `a[i]` shuruaati unchai hai; `t` sirf naye parcels ginta hai.
- Barabari me chhote shelf number ko milta hai.
- `t` 10^12 tak hai, to parcels ek-ek karke nahi rakhe ja sakte.

> **Note:** Har sawaal alag hai, to sawaalon ke jawab kisi bhi kram me de sakte hain.

## Hal tak pahuncho

### Example 1: chhote number wali unchi shelf

Unchaiyan 2 aur 0 hain. Parcels 1 aur 2 dono shelf 2 par jaate hain aur use 2 tak uthate hain. Parcel 3 se shelves baari-baari leti hain: 1, 2, 1, 2.

**Kyun ye example?** Baari shelf number se chalti hai, chahe shelf 2 neeche se shuru hui thi.

### Brute force

Heap rakho aur har parcel rakho: t 10^12 ke paas ho to ye kabhi khatam nahi hota. Saari shelves par sum karke har jawab dhundhna sahi hai, lekin q × n × 40 = 36 billion steps leta hai.

### Optimal

Shelves ko unchai se sort karo. m sabse neeche wali ko agli unchai tak laane me ek tay ginti ke parcels lagte hain, ek prefix sum jo sirf badhta hai. Binary search batata hai ki parcel t me kaunsi m shelves shaamil hain. Barabar hone ke baad wo number ke kram me baari leti hain, to baari bachi ginti mod m hai. Sawaalon ko m se sort karo, m badhne par shelf numbers Fenwick tree me daalo, aur k-wa sabse chhota lo.

## Code likho

Input padho, `shelfOf` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:emptiest-shelf-for-parcel-numb-run]]

Time complexity O((n + q) log(n + q)) hai aur extra space O(n + q) hai.

Aam galti: shelf number ke kram ki jagah unchai ke sorted kram me baari dena.

**Poore stages kood jao, phir ek round ko remainder se hal karo.**
