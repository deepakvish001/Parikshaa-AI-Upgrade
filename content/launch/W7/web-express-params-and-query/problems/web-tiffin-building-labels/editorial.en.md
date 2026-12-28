## The idea

In an address some signs have work to do: `/` parts the pieces, `?` begins the query, `%` begins a coded sign. A name that holds one of them must be coded before it goes into an address, or the sign does its work there. `encodeURIComponent("Wing A/2")` is `Wing%20A%2F2`: one piece, with no `/` left in it.

On the way in, Express first cuts the address at each `/`, and then decodes each piece. So `req.params.building` is already "Wing A/2", as people write it.

## Step by step

**1. Code each name by itself** and put the pieces together afterwards:

```js
`/areas/${encodeURIComponent(area.name)}/buildings/${encodeURIComponent(b.name)}`
```

**2. Take the params as they are.** Find the area first, and answer `404` if there is none.

**3. Look for the building among those of that area only.** "Wing A/2" stands in Shivaji Nagar and in Camp, and each has its own gate.

## Common mistakes

- **`encodeURI` on the whole address.** It is made for a finished address, so it leaves `/` and `?` alone. "50% Tower" opens, "Wing A/2" does not.
- **Coding only the building.** The area is a name too: "Sector 27/A, Nigdi".
- **Decoding once more.** `decodeURIComponent("50% Tower")` throws an error, since `% T` is no coded sign, and the caller gets `500`.
- **Searching all areas for the building.** Camp's crate then goes to the back gate in Shivaji Nagar.

## The whole solution

[[code-tabs]]
