A donor types a name, a mobile number and a blood group. One digit is missing, the page says nothing, and all the fields are empty again. Many give up there. Make the form a patient one, in `components/donor-form.tsx` and `app/actions.ts`.

**The rules**, checked on the server. All broken rules are shown at once, each under its field:

| Field | Rule | Message | `id` of the message |
|---|---|---|---|
| **Name** | not empty or only spaces | `Write your name.` | `name-error` |
| **Mobile number** | 10 digits, the first 6 to 9; spaces do not count | `Write a mobile number of 10 digits.` | `mobile-error` |
| **Blood group** | one of `GROUPS` | `Choose a blood group.` | `group-error` |

- A wrong field has `aria-invalid="true"`, and its `aria-describedby` names its message. A message goes once its field is right.
- After a mistake every field still holds what was typed or chosen.
- After a good form the donor is kept, the fields are empty, the number of people above the form is right, and the page says, for example, `Thank you, Anita Joshi. We will call 9876543210.`
- The page is not loaded again. Yet on a slow phone the form must also work **before its script has come**.

**Example.** `Anita Joshi`, `98765` and `AB-` give one message, under the mobile number. All three values stay.
