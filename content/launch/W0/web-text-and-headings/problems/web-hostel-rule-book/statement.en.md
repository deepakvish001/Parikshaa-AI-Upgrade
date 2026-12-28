The hostel's rule book is online, but all its titles look like common lines. Nobody finds a rule fast.

You know `<h1>`, the name of the whole page. Two more headings (titles) go below it, like the contents of a book:

- `<h2>` is a big part of the page.
- `<h3>` is a title inside the `<h2>` above it.

For a new part, go back to `<h2>`. The number is a **level**, not a size.

**In `index.html`, change the tags of these 11 titles from `<p>` to `<h2>` or `<h3>`.** This is the book's plan:

- **Rooms**
  - Quiet hours
  - Changing rooms
- **Mess**
  - Meal times
  - Guest plates
  - Sick meals
- **Visitors**
- **Going home**
  - Leave slip
  - Room key

The four bold names are the parts. The seven names under them are the inner titles. `Visitors` has no inner title.

Change the opening tag and the closing tag. Leave the `<h1>`, every other `<p>`, and all the words as they are. The style sheet counts your levels: it writes 1 before `Rooms` and 1.1 before `Quiet hours`.

Example, from another book:

```html
<h1>Cricket for beginners</h1>
<h2>Batting</h2>
<h3>How to hold the bat</h3>
<p>Both hands stay close together.</p>
<h2>Bowling</h2>
```
