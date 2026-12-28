Bijli office apne notices ek taar par latkata hai, har area ke liye ek board. Par har notice par `Power cut` likha hai, achhi khabar wale par bhi. **`notice.jsx` me component `Notice` ko aise badlo ki har tarah ke notice ko apna roop mile.** Board, `notice-board.jsx`, aur `style.css` ke saare rang diye hue hain.

`Notice` ko props `kind`, `text` aur `urgent` milte hain. `kind` teen cheezein tay karta hai: `label` ke shabd, `icon` ka nishaan, aur `notice` ke saath ek class.

- `"cut"`: `Power cut`, `✕`, class `cut`
- `"repair"`: `Repair work`, `…`, class `repair`
- `"back"`: `Power is back`, `✓`, class `back`
- koi aur kind: `Notice`, `i`, class `plain`. Office kabhi-kabhi naye kinds bana leta hai, aur page tootna nahi chahiye.

`urgent` true ya false hai. True ho to class `urgent` bhi aati hai, kind ki class ke saath. Inke alawa `className` me koi aur class ya shabd nahi hota.

Class ko braces me bana sakte ho, jaise `className={"bag " + colour}`. Teeno nishaan yahin se copy karo.

**Example.** `<Notice kind="cut" text="…" urgent={true} />` se ek article banta hai jiski classes `notice cut urgent` hain, nishaan `✕` hai aur label `Power cut`.
