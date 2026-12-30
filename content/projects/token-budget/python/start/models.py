# Two made-up models. They are finished: the same question always gets the same answer. No key, no internet.
import re
import time
from itertools import count

# For the checks: every call that reached a model.
calls = []

ANSWERS = [
    (r"poster", "Use one large photo, the date, the place, and no more than twelve words.", "One photo, few words."),
    (r"slogan", "Seven sips, one summer: come thirsty.", "Come thirsty."),
    (r"email|letter", "Dear sir, we ask for the hall on Friday from four to six. Thank you.", "Please give us the hall on Friday."),
    (r"", "I would ask a person who was there last year.", "Ask a person."),
]

eclipses = count(1)


def tokens_of(text):
    """How many tokens a question has. Here each word is one."""
    return len(text.split())


class Model:
    def __init__(self, name, price, most):
        self.name = name
        self.price = price  # paise for one token
        self.most = most  # the longest answer it ever gives, in tokens

    def ask(self, question):
        """Returns {"text", "tokens"}: `tokens` is all that is charged, the question and the answer with it."""
        calls.append({"model": self.name, "question": question})
        time.sleep(0.04)
        low = question.lower()
        if "storm" in low or ("eclipse" in low and next(eclipses) == 1):
            raise RuntimeError("the model is overloaded")
        _, long, short = next(a for a in ANSWERS if re.search(a[0], low))
        text = long if self.name == "large" else short
        # The model adds a few tokens of its own to every call. Only it knows how many.
        return {"text": text, "tokens": tokens_of(question) + tokens_of(text) + 3}


models = {"large": Model("large", 5, 40), "small": Model("small", 1, 20)}
