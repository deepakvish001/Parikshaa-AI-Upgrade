## The idea

A check in one program protects only that program. A **validator** belongs to the collection, so it looks at every insert and every update, whoever sends it. `$jsonSchema` describes a good document, and `collMod` gives that description to a collection that is there already.

[[code-tabs]]

## The four words of the schema

- **`required`** lists the fields that must be there. The rules under `properties` speak only of a field that is present, so without `required` an entry with no marks at all gets in.
- **`bsonType: "int"`** is a whole number. `"number"` would also take 35.5. The Node driver sends 35 as an `int` and 35.5 as a `double`.
- **`minimum` and `maximum`** hold the ends too: 0 and 100 are both fine.
- **`enum`** is the list of the only values allowed.

## Who checks what

The database says no with error 121. That keeps the data clean, but it is not a kind message for a teacher. So the page looks first at what a teacher often gets wrong, and names the field. `$jsonSchema` cannot compare two fields of a document either; a validator can do that with `$expr` beside the schema, if the import should obey this rule too.

An update is checked as it would be **after** the change. That is why adding 20 to 90 is refused, and the 90 stays.

The validator does not go through the old entries. They stay until somebody corrects them.

## Common mistakes

- **All rules in `checkEntry`.** The page is safe, and the import goes on saving 140.
- **`422` for every error.** Adding marks to an old entry whose `marks` is a text fails as well, but with another code. The person who gets `422` looks for a mistake in what was sent, and there is none.
- **`createCollection` with the validator.** Here it throws an error, since the collection exists.
