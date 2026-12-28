## The idea

A page like this is easier to draw than to describe. CSS lets you do just that: **give each region a name, then write the map with these names**. When the screen gets wide, the regions keep their names and only the map is replaced.

## Step by step

**1. Name the regions.** Each region says its name once:

```css
.top { grid-area: top; }
.water { grid-area: water; }
.notices { grid-area: notices; }
.contacts { grid-area: contacts; }
.foot { grid-area: foot; }
```

**2. The map for the phone.** One text is one row, and here each row has one name:

```css
.page {
  display: grid;
  grid-template-areas:
    "top"
    "water"
    "notices"
    "contacts"
    "foot";
  gap: 16px;
}
```

**3. The map from 800 px.** Three rows with three names each:

```css
@media (min-width: 800px) {
  .page {
    grid-template-columns: repeat(3, minmax(0, 1fr));
    grid-template-areas:
      "top top water"
      "notices notices water"
      "contacts foot foot";
  }
}
```

`water` stands in two rows, so the region is two rows tall, gap included. A name must always form a full rectangle. If it forms an L, the browser throws the whole map away.

**Line numbers work too.** `grid-column: 3` with `grid-row: 1 / span 2` puts the water box in the same place. The map is only easier to read, and to change next year.

## Order for eyes, order for the keyboard

The map moves boxes on the screen, nothing else. The Tab key and a screen reader follow **the order of the HTML**: header, water, notices, contacts, footer. Try it: press Tab at 1280 px. The focus goes through the links in the notices first, then through the phone numbers. So write the HTML in an order that makes sense by itself, and let the map stay close to it. If a map sends the focus jumping across the page, change the HTML.

## Common mistakes

- **Names, but no map for the phone.** If a name is not in any map, the browser does not ignore it. It makes one new place outside the grid, and all five regions land there, one on top of the other. Write a map for the phone, or put the names into the media query.
- **No column widths.** The map only says who stands where. Without `grid-template-columns` each column is sized by its content, and the three are not equal.
- **`align-items: start`.** Then each region is only as high as its own content, and the water box ends before the notices do. Without it, regions stretch to fill their place.
- **`min-width: 801px`.** At exactly 800 px the page is still in one column.

## The whole solution

[[code-tabs]]
