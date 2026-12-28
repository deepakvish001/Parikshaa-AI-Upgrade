## The idea

A colour is never readable by itself. What matters is the **pair**: how light the text is against how light its background is. So go part by part, look at the background first, and pick a paint from the other end of light and dark.

## Step by step

**1. Sort the paints.** Cream, Cashew and Turmeric are light. Mint, Jamun and Tamarind are dark. Chilli and Tea are fairly dark.

**2. Take the easy pairs.** Breakfast has a pale background, so it needs dark text. Lunch and dinner are dark, so they need light text:

```css
.breakfast { color: #124f37; }
.lunch { color: #fff8ec; }
.dinner { color: #e6d3b1; }
```

The headings, hours and dishes get the colour from their meal, because `color` is inherited.

**3. Look out for a box inside a box.** A `.price` tag inherits its text colour too, but it has a pale background of its own. Without a rule, the light text of lunch lands on a pale tag. So the tag sets its own colour.

**4. Size changes the limit.** Thick, large letters are easier to see, so the title needs only 3. Chilli on the yellow gives 3.5: fine for `.title`, too weak for the small `.date` on the same yellow.

## All the pairs that pass

| Part | Paints and their contrast |
|---|---|
| `.title` | Chilli 3.5, Tea 3.7, Mint 5.2, Jamun 7.4, Tamarind 9.1 |
| `.date` | Mint 5.2, Jamun 7.4, Tamarind 9.1 |
| `.breakfast` | Chilli 5.5, Tea 5.7, Mint 8.0, Jamun 11.4, Tamarind 14.0 |
| `.lunch` | Turmeric 5.2, Cashew 6.5, Cream 9.0 |
| `.dinner` | Turmeric 7.4, Cashew 9.3, Cream 12.9 |
| `.price` | Chilli 5.2, Tea 5.4, Mint 7.6, Jamun 10.9, Tamarind 13.3 |
| `.notice` | Jamun 5.4, Tamarind 6.6 |

The numbers are cut after one decimal, as on the meter.

## Common mistakes

- **Light text on orange.** It looks lively, but orange is a rather light colour: Cream gives only 2.3. Dark text wins here.
- **One colour for the whole yellow head.** What is enough for the title may be too weak for the small date.
- **Forgetting the tags.** They are fine at breakfast and vanish at lunch, so look at every place where a class is used.
- **Changing the background.** The meter turns green, but the task was to keep the paint on the wall.
- **Trusting your own eyes only.** On a phone in the sun the same page is much harder to read. That is why there is a number.

## The whole solution

[[code-tabs]]
