Ek junction par `n` platforms aur `m` footbridges hain. Footbridge `j` platform `u[j]` aur `v[j]` ko jodta hai. Platform `i` ka bag balance `b[i]` hai: positive number yaani extra bags, negative number yaani bags kam, aur `0` sahi hai.

Coolie jodi me kaam karte hain, footbridge ke har sire par ek. Ek move me wo ek footbridge chunte hain aur ya to **dono apne sire par ek bag rakhte hain** ya **dono ek bag hatate hain**. Yaani dono balance saath me 1 badhte hain, ya saath me 1 ghatte hain. Beech me balance zero se bahut upar ya neeche ja sakta hai.

**Group** un platforms ka sabse bada set hai jo footbridges se aapas me jude hain. Bina footbridge wala platform apne aap me ek group hai.

**Wo groups gino jinme saare balance kabhi `0` nahi ho sakte**, chahe kitne bhi moves karo.

Function `stuckGroups(n, b, u, v)` likho (Python aur C me: `stuck_groups`) jo ye ginti lautaye.
