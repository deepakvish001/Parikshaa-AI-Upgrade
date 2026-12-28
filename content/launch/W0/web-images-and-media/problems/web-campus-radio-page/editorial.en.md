## The idea

A sound says nothing to someone who cannot hear it. A film loses its words when the phone is on silent. A frame is a closed box to someone who cannot see it. So each of the three needs **a way in with words**: a transcript, captions, a title.

## Step by step

**1. The player.** `<audio>` without `controls` is not seen at all. With it, the browser gives play, volume and a bar that also work from the keyboard.

```html
<audio controls>
  <source src="episode-12.mp3" type="audio/mpeg">
  <source src="episode-12.ogg" type="audio/ogg">
</audio>
```

The browser goes down the list and plays the first file it can. `type` lets it skip a kind it does not know without fetching it. These are two forms of one episode, not two episodes.

**2. The transcript.** A plain link after the player. It helps Farida, and also the student who only wants to find one line, or who has little data left.

**3. The film.** `width` and `height` keep its place before it arrives, as with a picture. The CSS then makes it fit a phone in the same shape.

**4. The captions.** They come from a file of their own, with a time for each line:

```html
<track kind="captions" srclang="en" label="English" src="tour.vtt" default>
```

`captions` hold the speech and also sounds that matter, such as "[door closes]". `subtitles` are for people who hear but do not know the language. `label` is the name in the player's menu, and `default` turns the track on.

**5. The frames.** An `<iframe>` is a page in the page. Its `title` tells what is inside before one goes in.

## Common mistakes

- **`autoplay`.** The sound covers the voice of a screen reader, and it wakes the whole room. Many browsers block it anyway.
- **One title for all frames.** "Frame, frame" or the same name twice helps nobody to choose.
- **A `<source>` for the captions.** A `<source>` is another file of the same film. Words with times need `<track>`.
- **Fallback text in place of a transcript.** Text inside `<audio>` is shown only by browsers that do not know the tag.

## The whole solution

[[code-tabs]]
