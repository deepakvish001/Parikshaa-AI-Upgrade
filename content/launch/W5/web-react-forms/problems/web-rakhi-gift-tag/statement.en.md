A sweet shop prints a small tag for every rakhi box. The customer types a name, and wants to see it on the tag before it is printed. The page is drawn, but the tag does not listen yet. **Make the component `GiftTag` work in `gift-tag.jsx`.** The other files are fixed. Keep the label and the id `tag-name`.

- **The tag follows the field.** What stands in the field **Name on the tag** also stands in `#tag-name`. It changes with every key, while the person is still typing.
- **No name yet.** When the field is empty, the tag says `My brother`. A field with only spaces in it counts as empty too.
- **The field is left alone.** It keeps the text just as it was typed, with its spaces. A name may have two words, such as `Rohan Bhaiya`.
- **Clear** empties the field, and so the tag says `My brother` again. After that a new name can be typed.

You need only one new thing here: a text field whose text the component knows.

**Example.** Type `Meena`: the tag says `Meena`. Press **Clear**: the field is empty and the tag says `My brother`.
