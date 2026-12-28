## The idea

Not every picture has something to say. Before you write an `alt`, ask what the page would lose without the picture. There are three answers here, and each one leads to another kind of `alt`.

## Step by step

**1. Nothing but beauty is lost.** The rangoli border and the small icons repeat what the eye already has. An empty `alt` tells the screen reader to skip them:

```html
<li><img class="icon" src="clock.svg" width="48" height="48" alt=""> Open from 10 am to 9 pm</li>
```

With "clock" in the `alt`, the listener would hear "clock, Open from 10 am to 9 pm". That is one word of noise in every line.

**2. A fact is lost.** The dates are written only inside the poster. The text in a picture is drawn, so a screen reader cannot count on reading it. All of it goes into the `alt`: name, dates, place and price.

**3. A way to go is lost.** A link is named by what is inside it. If that is only a picture, the `alt` becomes the link's name:

```html
<a href="#way"><img src="map.svg" width="200" height="140" alt="Way to the mela"></a>
```

Now the reader says "Way to the mela, link". "Map with a red pin" would describe the drawing and hide the purpose.

## Common mistakes

- **Leaving the `alt` out.** It looks the same on the screen, but it says "somebody forgot". Some screen readers then read the file name.
- **An empty `alt` everywhere.** The page becomes quiet, and two links lose their name.
- **Half of the poster.** The date without the place sends people to the wrong ground.
- **The words "icon of".** Nobody comes to the page for an icon.

The same clock could need words on another page, for example if it stood alone without a text beside it. Look at the place, not only at the picture.

## The whole solution

[[code-tabs]]
