## A handler can answer with anything

JSON is only the most common case. A `Response` takes a text (or bytes) and headers, and the headers say what it is:

```ts
return new Response(sheet, {
  headers: {
    "content-type": "text/csv; charset=utf-8",
    "content-disposition": `attachment; filename="${slug}-roll.csv"`,
  },
});
```

- **`content-type`** says what the text is. The charset belongs to it: without it some programs guess, and the `ë` in Zoë turns into two strange signs.
- **`content-disposition: attachment`** says what to do with it: do not show it, keep it. The file name comes along. A leader with three treks then finds three files that can be told apart.

This is one of the things that a page cannot do. A page always answers with HTML. For files, pictures, calendars and feeds you need a handler.

## CSV has one difficulty

A comma ends a value. So what about a village with a comma in its name? The value goes into double quotes. And a quote inside such a value is written twice, so that it is not taken for the end.

```ts
const cell = (value: string) => (/[",\n]/.test(value) ? `"${value.replaceAll('"', '""')}"` : value);
```

One function for one value, and the rest is two `join`s. It also looks at line breaks, because a note of two lines would otherwise make two rows.

`replaceAll` with a plain text replaces every quote. `replace` would double only the first, and that goes unnoticed until somebody has two of them in a note.

## Check before you write headers

The 404 leaves the function before a header for the file is written. Otherwise a wrong address would download a file that holds an error message.

## Good to know

A plain `<a href>` is right for such a link. A `<Link>` tries to go to a page, and there is no page here.

If a sheet goes to a spreadsheet and strangers can write into it, look out for values that begin with `=`: some programs take them for formulas and run them.

[[code-tabs]]
