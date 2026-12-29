# The mail of the library. It is finished: here every mail is a line in mail.txt.


def send(email, text):
    with open("mail.txt", "a", encoding="utf-8") as f:
        f.write(f"{email}: {text}\n")
