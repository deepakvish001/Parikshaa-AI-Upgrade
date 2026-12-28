Stalls at a village mela are booked on a web page. When a form is sent, the browser packs all answers into one line of text, like `stall=12&item=toys`. The mela office wants to read them back.

The text is read like this:

1. `&` stands between the pieces. An empty piece is skipped.
2. In each piece the **first** `=` ends the name, and everything after it is the value. A piece without `=` is a name with an empty value. A name can be empty too.
3. Then the name and the value are decoded, each on its own. `+` means a space. `%` with two hex digits after it (`0-9`, `a-f`, `A-F`) means one byte with that number. Every other character stands for itself, and so does a `%` without two hex digits after it. What comes out is not decoded a second time.
4. The bytes together are text in UTF-8, where one character can take several bytes: `%E2%82%B9` is `₹`.

**Write `valuesOf(text, names)`.** `text` is the packed line and `names` is an array of names, already in plain form. Return an array with one entry for each name of `names`, in the same order: the array of **all** decoded values given under that name, in the order they stand in the text. If the name never appears, its array is empty. Names must match exactly, so `Item` is not `item`.

The program around your function reads the input and prints.
