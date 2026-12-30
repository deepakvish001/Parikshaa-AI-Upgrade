## Two tables, not one

The trouble begins when a name and its text are one thing. Split them. One table says which content a name points to. The other keeps the contents. Sixty names can then point to one text.

What do you call a content? Its hash, a short number worked out from every byte. The same text gives the same hash for everybody, so finding a copy is one look.

## Counting who still needs it

A content may go when no name points to it. Keep a count: one up for every new name, one down for every name that goes. At 0 the disk is cleared.

The count is easy to spoil at one place: replacing a text by the same text. The new use goes up, the old one goes down, and both are the same content. Do both steps always, up first, and the special case disappears. If you skip one of them because "nothing changed", the count drifts, and one day a text is cleared that somebody still has.

## Fair to each student

It is tempting to charge a student only for new contents. Then the first one of sixty pays for the notes, the other fifty-nine pay nothing, and when the first one deletes, somebody else is suddenly over the limit through no act of their own. So each pays for their own names. The saving belongs to the college.

## Clearing meets uploading

The last name goes, and the disk begins to clear, slowly. In that moment another student uploads the same text. If the upload sees "it is there" it writes nothing, and a breath later the text is gone. The student has a name that points to nothing.

A second look at the count does not help, because the clearing has already begun. Work on *one* content has to stand in line: clear, then write. Each one looks at the count when its turn comes, and not before. Different contents never wait for each other.

The same line solves the crowd. Ten uploads of one text come at once, the first writes, and the others find it there when their turn comes.

## Names first, disk after

Change the names and the counts in one step, with nothing slow in between. Then let the disk catch up. Until it has, keep the uploaded bytes at hand, and give them to anybody who reads that name in the middle.
