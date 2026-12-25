## Samasya

Playlist actions ke log se playlists ki abhi ki haalat banao.

## Samasya samjho

Ek ek event dobara chalane ke liye loop chahiye. Uski jagah har gaane ke liye poochho ki kaunse events ab bhi result badal sakte hain.

**Kyun ye example?** Isme ek removal, ek aage le jaana aur 2 playlists ke mile hue events hain.

> **Note:** List ka order 2 alag times par tika hai: gaana kab juda aur aakhri baar kab upar le jaaya gaya.

## Hal tak pahuncho

1. `'clear'` history mita deta hai. Har playlist mein aakhri wale ke baad ke events rakho.
2. `'remove'` us gaane ki history mita deta hai. Gaana tab maujood hai jab aakhri `'remove'` ke baad koi `'add'` ho.
3. Aisa **pehla** `'add'` judne ka pal hai; baad ke adds kuch nahi badalte.
4. `'top'` tabhi ginta hai jab wo judne ke pal ke baad ho.

Top par le jaaya gaya gaana un sab se upar rehta hai jo kabhi move nahi hue, aur move hue gaano mein sabse naya move sabse upar. Naya gaana aakhir mein jaata hai, yaani unke peeche hi. To sort hai: move hue pehle, move time descending, phir baaki judne ke time se.

## Code likho

Pehla tab yahi stages banata hai. Doosra wo adds rakhta hai jinhe baad mein kuch nahi mitata aur har gaane se aage wale gaane ginta hai.

[[code-tabs]]

## Jaancho aur seekho

Test karo: dobara add, maujood na hone wale gaane ka remove, add se pehle top, top ke baad dobara add kiya gaana, aur khaali reh jaane wali playlist.

**Time complexity:** `N` events ko group aur sort karna `O(N log N)` hai.

> **Note:** Adds minus removes ginna galat hai, kyunki dobara kiye actions kuch nahi badalte.
