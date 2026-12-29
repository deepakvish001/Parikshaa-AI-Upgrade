**Write `askLabels(lines, names)`, which returns the values of the asked HTTP headers.** A **header line** is a name, a `:` and a value, like `Content-Type: text/html`.

The rules of HTTP that we use:

1. The first `:` of the line ends the name. The value may hold more `:`.
2. Capital and small letters make no difference in a name: `Accept` and `ACCEPT` are the same name. In a value they do.
3. Spaces and tabs before and after the value do not belong to it. There may be none, one or many. Spaces and tabs **inside** the value stay. A value can be empty.
4. If several lines have the same name, their values are joined into one, in the order of the lines, with `, ` (a comma and a space) between them. An empty value is joined like any other.
5. The name `Set-Cookie`, in any mix of letters, is the exception: a cookie can have a comma inside. Its values are never joined and stay apart, in the order of the lines.

**Write `askLabels(lines, names)`.** `lines` is the array of header lines and `names` the array of names asked for. Return an array with one entry for each asked name, in the same order. The entry is an array of values: empty if no line has that name, one joined value for an ordinary name, and all values one after another for `Set-Cookie`.

The program around your function reads the input and prints.
