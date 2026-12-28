## The idea

Any site gets visitors at addresses that do not exist: a typing mistake, an old link, a wrong leaflet. Next.js looks through the folders, finds no `page.tsx` that fits, and shows its own short message. With `app/not-found.tsx` you put yours in its place.

A good page of this kind does three things. It says what happened, it offers a way on, and it is honest with machines: the status stays 404.

## Step by step

**1. The file.** Its name and place must be exactly `app/not-found.tsx`. It is a component with a default export. It takes no props, and the root layout stands around it, so the menu is there without any work.

**2. The picture.** Everything in `public` is served as it is, from the root of the site. So leave `public` out and begin with a slash:

```tsx
<img src="/empty-loom.svg" alt="An empty loom" />
```

**3. The way back.** `<Link href="/">` takes the visitor home. One surprise: leaving a wrong address, version 16 loads the site anew even with `<Link>`. That is no mistake of yours. From the home page on, links work as you know them.

At work, many sites also put a search field or their most visited pages here.

## Common mistakes

- **`src="/public/empty-loom.svg"`.** The path in your project and the address in the browser are two things. At this address there is no file.
- **`src="empty-loom.svg"`.** At `/stall-99` it happens to work. At `/halls/silk/stall/99` the browser asks for `/halls/silk/stall/empty-loom.svg` and gets nothing. A page that shows at any address needs addresses that begin with `/`.
- **`app/not-found/page.tsx`.** This is an ordinary page at the address `/not-found`. Nobody goes there, and lost visitors still see the message of Next.js.
- **A page that takes every address, `app/[...any]/page.tsx`.** It looks right on the screen, but it is a real page, so the server answers 200, "all is well". Search engines then list thousands of addresses that do not exist.

[[code-tabs]]
