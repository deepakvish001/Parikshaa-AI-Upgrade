## Two forms, one action

`min`, `max` and `required` live in the HTML of one page. They help the person who types: the browser points at the field before anything is sent. They cannot protect the list, because a form can be sent without them. Here a second page does it. Outside, one line of `curl` or an edit in the browser's tools is enough. Both ways end in the same action, so **the rules belong in the action**. The HTML limits stay, as a kindness.

## A rule that a wrong value slips through

`Number("twenty")` is `NaN`, and every comparison with `NaN` is false. So `age < 18 || age > 65` is false for it, and the donor goes through. There are two ways out:

- ask what the value must be: `Number.isInteger(age)` is false for `NaN` and for `30.5`;
- turn the question around: `!(weight >= 45)` is true for `NaN` too.

An empty field gives `Number("")`, which is `0`. Here the lower limits catch it. Where 0 is allowed, look at the text first.

[[code-tabs]]

## Leave early

One `return` for each rule, and the last lines run only for a good donor. When a message is needed later, each `return` is the place where it goes.
