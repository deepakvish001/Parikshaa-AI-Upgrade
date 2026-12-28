## Who knows that a form is running

React runs the form's action, so React knows when it starts and when it ends, with the new list on the page. `useFormStatus` passes this on. There is no state of ours to set, and so none that we could forget to take back. That is the weak side of a `useState` set by the click: the click also comes when the browser refuses an empty field, and then nothing ever ends.

## It looks up, not down

The hook tells of the form **around** the component that calls it. `OrderForm` draws the form and is not inside it, so there `pending` is always `false`, without any error. The button in a component of its own, `Send`, stands inside. It can now be used in every form of the site.

## Which of the two

When a button sends a form, its `name` and `value` go along with the fields. `data` is that very `FormData`, or `null` when nothing runs. One comparison tells the pressed button from the other.

[[code-tabs]]

## Enough against two orders?

A disabled button stops an impatient thumb. It does not stop a phone that sends the same request again on a weak network, or two open tabs. Where a second order costs money, the server must know that it has seen this one already. The last problem of this chapter does that.
