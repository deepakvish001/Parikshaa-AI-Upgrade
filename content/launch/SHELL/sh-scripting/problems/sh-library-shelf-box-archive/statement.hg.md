Ek library shelves par har member ki ek chhoti record file rakhti hai, aur purane records compressed boxes mein pack karti hai. Program `mktemp -d` se temporary folder banakar usme chala jaata hai. Record file `shelves/SHELF/NAME.txt` hai; box file `boxes/BOX.tar.gz` hai.

**Paanchon functions likho.**

- `do_put SHELF NAME TEXT`: record likho, purana ho to badal do. Kuch print nahi.
- `do_pack SHELF BOX`: shelf ke saare records box mein daalo aur shelf se hata do. Usi naam ka purana box badal jaata hai. `pack BOX: K` print karo, records ki ginti. Shelf par koi record na ho to `pack BOX: nothing` print karo aur purana box waisa hi chhodo.
- `do_open BOX`: box ke records unki shelves par wapas lao, par **jo record abhi shelf par hai use mat chhuo**. Box bana rehta hai. `open BOX: R` print karo, wapas aaye records ki ginti, ya `open BOX: missing`.
- `do_list BOX`: `list BOX:` aur phir box ke har record ke liye `SHELF/NAME`, order mein, space se alag, ya `list BOX: missing`.
- `do_show SHELF`: shelf ke har record ke liye `NAME: TEXT`, naam ke order mein, ya `show SHELF: empty`.
