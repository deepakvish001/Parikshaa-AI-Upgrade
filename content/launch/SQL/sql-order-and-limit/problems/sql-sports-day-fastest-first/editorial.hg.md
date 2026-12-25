## Samasya

**Har run dikhao, sabse tez wala sabse upar.**

Pehle sample mein Anu (1285) pehle aati hai, phir Bhavna (1310), phir Chetan (1420), jabki Chetan ki row sabse pehle store hui thi.

## Samasya samjho

Saari rows aur do columns rakhne hain. Sirf order badalta hai. Tez runner ko kam time lagta hai, isliye sabse tez pehle matlab sabse chhota number pehle. Saare times alag hain, isliye sahi order ek hi hai.

> **Note:** `ORDER BY` ke bina database koi order promise nahi karta. Rows aaj sorted dikh sakti hain aur kal nahi.

## Hal tak pahuncho

**Kyun ye example?** Chetan sabse pehle store hua hai par use aakhir mein print karna hai. Isliye table seedha padhna kaafi nahi; sort maangna padega. Sort key wo column hai jo speed naapta hai, `time_cs`. Lane aur naam ka isse koi lena dena nahi.

## Code likho

Do columns select karo, phir `ORDER BY time_cs` lagao. Kuch na likho to ascending, yaani chhote se bada, hi milta hai; `ASC` bhi wahi kehta hai. Doosri query ek aur tareeka dikhati hai: time ko negative karke descending sort.

[[code-tabs]]

## Jaancho aur seekho

Dry run: times 1420, 1285 aur 1310 ban jaate hain 1285, 1310, 1420. 985 aur 10020 jaise times bhi try karo: column number hai, isliye 985 pehle aata hai.

**Time complexity:** `n` rows padhna aur sort karna `O(n log n)` hai. `time_cs` par index (`unique` rule khud ek bana deta hai) se alag sort ke bina order mil sakta hai.

**Common mistakes:** naam ya lane se sort karna; `DESC` lagana, jisse sabse dheema pehle aata hai; `LIMIT` lagana, jisse runners gayab ho jaate hain.
