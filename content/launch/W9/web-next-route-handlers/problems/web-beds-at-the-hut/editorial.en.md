## Two places in one address

`/api/huts/lake/beds?people=4` carries two pieces of data, and they come to the function in two ways:

```ts
export async function GET(request: Request, { params }: { params: Promise<{ hut: string }> }) {
  const { hut } = await params;
  const people = new URL(request.url).searchParams.get("people");
```

- The **path** says which thing is meant. The folder `[hut]` gives it its name, and `params` is a promise that has to be awaited.
- The **query** says something more about the question. It is not in `params`. The function reads it from the request's address. With `NextRequest` in place of `Request`, `request.nextUrl.searchParams` is a little shorter.

## The status is part of the answer

An app looks at the status first. 404 says "what you ask for does not exist", 400 says "I do not understand your question", and 200 says "here it is". An error inside a 200 is found only by those who read the body with care, and that is hardly ever done.

The order counts too. First comes the hut, then `people`: of a hut that does not exist there is nothing to say about beds.

## Text is not a number yet

Everything in an address is text. There are three ways to be fooled:

- `Number("")` is `0`, and `Number(" ")` too.
- `parseInt("3x", 10)` is `3`, and `parseInt("2.5", 10)` is `2`.
- `Number(people) || 1` turns every nonsense into 1, and makes a 1 of an honest 0.

The pattern `/^[1-9]\d*$/` looks at the text from the first sign to the last: a digit from 1 to 9, then any digits. What passes is a whole number from 1 up, and nothing else passes.

## Zero is a value

`if (!beds.free)` is true for a full hut. Ask what you really want to know: is there a hut, `beds === undefined`?

[[code-tabs]]
