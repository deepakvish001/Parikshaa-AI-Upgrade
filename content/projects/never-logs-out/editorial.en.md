## A token is a key, not a picture

A screen that shows the login form again has not logged anybody out. The token may still be in the browser's memory, in a copied address, in a thief's pocket. A session is over only when the server says no to its token. So the question for every complaint is the same: when this token comes back, what does the lookup find?

## Two lists that must agree

The old code kept each session twice: in a table by token, and in a list for each member. **Log out** cleaned the list, the lookup read the table. Whenever one fact stands in two places, some path will change only one of them. Keep one table and work out the member's list from it when somebody asks. With a few devices for each member that costs nothing, and the bug has nowhere to live.

**Log out everywhere** had another trap. It walked along the list and took things out of the same list. After the first one is gone, the second stands in its place, and the walk steps over it. With one device it works, so nobody noticed. First collect what must go, then remove it.

## Two clocks for one session

"Last seen" belonged to the member, so the phone kept the desk alive. It belongs to the session. But that alone is not enough: a page that refreshes by itself is never quiet. So there is a second limit, counted from the login, which no request can move. Look at both **before** you write down the new time. Otherwise each look brings the dead session back to life.

## A new password means: everybody out

People change a password because they are afraid that somebody else is inside. If the old sessions live on, the change helps against tomorrow's login and not against today's guest. End all the others, and keep the one that made the change, because it has just proved that it knows the old password.

## The answer that says too much

"No such email" is friendly, and it lets a stranger try a list of addresses and learn who is a member. One answer for both mistakes closes that. The other door is easily forgotten: the page for a lost password. It says the same to everybody, and only the mail differs. The time of an answer can tell as well, so the password check here works equally long for an email that nobody has.
