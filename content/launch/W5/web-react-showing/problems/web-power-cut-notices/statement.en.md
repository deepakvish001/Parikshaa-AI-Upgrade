The electricity office hangs its notices on a wire, one board for each area. But every notice says `Power cut`, even the one with the good news. **Change the component `Notice` in `notice.jsx` so that each kind of notice gets its own look.** The board, `notice-board.jsx`, and all the colours in `style.css` are given.

`Notice` gets the props `kind`, `text` and `urgent`. The `kind` decides three things: the words in `label`, the sign in `icon`, and one class beside `notice`.

- `"cut"`: `Power cut`, `✕`, class `cut`
- `"repair"`: `Repair work`, `…`, class `repair`
- `"back"`: `Power is back`, `✓`, class `back`
- any other kind: `Notice`, `i`, class `plain`. The office invents new kinds now and then, and the page must not break.

`urgent` is true or false. When it is true, the class `urgent` comes as well, beside the class of the kind. Apart from these there is no other class or word in `className`.

You can work a class out in braces, as in `className={"bag " + colour}`. Copy the three signs from here.

**Example.** `<Notice kind="cut" text="…" urgent={true} />` gives an article with the classes `notice cut urgent`, the sign `✕` and the label `Power cut`.
