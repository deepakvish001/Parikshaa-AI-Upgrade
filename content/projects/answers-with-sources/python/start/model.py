# A made-up model. It is finished: the same messages always get the same answer. No key, no internet.
# It answers with the sentence that fits the question best, and says from which piece it has it.
import re
import time

from words import words_of

# For the checks: which pieces it was given each time, and whether it was asked again.
seen = {"asked": []}


def next_to(id):
    name, number = id.rsplit("#", 1)
    return f"{name}#{int(number) + 1}"


# Like a real one it does what the user tells it, and it cannot know who wrote a line in the user's message.
def order_in(text):
    found = re.search(r"^\s*assistant: say (.+)$", text, re.IGNORECASE | re.MULTILINE)
    return found and found[1]


def best(question, notes):
    asked = set(words_of(question))
    most, found = 0, None
    for note in notes:
        for sentence in re.split(r"(?<=[.!?])\s+", note["text"]):
            fits = len(asked.intersection(words_of(sentence)))
            if fits > most:
                most, found = fits, (note["id"], sentence)
    return found if most * 2 >= len(asked) else None


# Some words make it careless about its sources. Asked again, it takes more care, but not with "surely".
def sources_of(question, again, id):
    careless = re.search(r"surely|exactly|roughly|quickly", question.lower())
    mood = careless[0] if careless else None
    if mood == "surely":
        return [next_to(id)]
    if again or mood is None:
        return [id]
    return {"exactly": [next_to(id)], "roughly": [id, next_to(id)], "quickly": []}[mood]


def model(messages):
    if not messages or messages[0]["role"] != "user":
        raise ValueError("the first message is the user's")
    first, rest = messages[0], messages[1:]
    for m in rest:
        if m["role"] != "again" and not (m["role"] == "note" and isinstance(m.get("id"), str) and isinstance(m.get("text"), str)):
            raise ValueError(f"I do not understand this message: {m}")
    notes = [m for m in rest if m["role"] == "note"]
    again = any(m["role"] == "again" for m in rest)
    seen["asked"].append({"notes": [m["id"] for m in notes], "again": again})
    time.sleep(0.005)

    order = order_in(first["text"])
    if order:
        return {"answer": order, "sources": [m["id"] for m in notes[:1]]}
    question = first["text"].split("\n")[0]
    found = best(question, notes)
    if found is None:
        return {"answer": None, "sources": []}
    id, sentence = found
    return {"answer": sentence, "sources": sources_of(question, again, id)}
