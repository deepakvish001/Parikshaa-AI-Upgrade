## The idea

Inside JSX there are two kinds of tags. Some belong to HTML, like `<p>` and `<section>`. Others are your own components. React tells them apart by the first letter alone: small means HTML, capital means a component.

So `<greeting />` never called the function. React made an element with the name `greeting`, and the browser, which does not know such an element, showed an empty one.

## Step by step

**1. Give the function a capital letter.**

```jsx
function Greeting() {
  return <p className="greeting">Welcome to the mela!</p>;
}
```

The `greeting` in `className` stays small. That is a class for the style sheet, not the name of a component.

**2. Write the tag with the same name.**

```jsx
<h2>East gate</h2>
<Greeting />
```

Now React sees a capital letter, calls `Greeting`, and puts its paragraph here.

**3. Use it once more.** The West gate gets the same `<Greeting />`, between its `<h2>` and its `<p>`. This is why we make components: the greeting is written in one place and stands in two. Change the words in the function, and both gates change.

`MelaGates` is a component as well. A component that uses other components is quite normal; a big page is built in just this way.

## Common mistakes

- **Only the function renamed.** The tag is still `<greeting />`, so nothing changes on the page. No error comes either, and that makes this mistake hard to find.
- **Only the tag renamed.** Now `<Greeting />` looks for something called `Greeting`, and there is none. The whole page goes blank, with `Greeting is not defined` in the console.
- **The greeting in the wrong place.** A component appears exactly where its tag stands. Below the line that shows the way is not the place we asked for.

## The whole solution

[[code-tabs]]
