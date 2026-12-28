## The idea

A new form is not wrong, it is only empty. The browser keeps two facts about each field: does the value follow the rules, and has the person **used** the field. `:invalid` asks only the first question. `:user-invalid` asks both.

## Step by step

**1. The wrong fields.** The name of an element is not needed, so the same rule suits `input` and `select`:

```css
:user-invalid { border-color: #b3261e; }
```

**2. The note under it.** The note comes after the field and has the same parent, so `~` can reach it:

```css
:user-invalid ~ .bad { display: block; }
```

The words matter. Many people cannot tell this red from this green, but everybody can read "Donors are 18 to 65 years old".

**3. The right fields.** `:user-valid` is the partner. There is one surprise: an empty optional field breaks no rule, so it is valid. After the button is pressed it would get "Looks right" for nothing.

**4. Leave the empty ones out.** Both optional fields have a placeholder, and `:placeholder-shown` matches as long as it is seen, that is, while the field is empty:

```css
:user-valid:not(:placeholder-shown) { border-color: #1d7a45; }
```

A field without a placeholder never matches `:placeholder-shown`, so the required fields are not touched by this.

## Common mistakes

- **`:invalid` and `:valid`.** They are true from the first second, so the fresh page is red in four places.
- **`:user-valid` alone.** The empty email turns green after the button.
- **Rules for `input` only.** The blood group is a `select`. It stays grey, and nobody sees what is missing.
- **`:required:user-valid`.** The empty email stays plain, but a well filled one does too.

## The whole solution

[[code-tabs]]
