# A made-up model for the help desk of a college. It is finished: the same prompt and input always get the same answer. No key, no internet.
import re
import threading
import time

# For the checks: the most calls at one time, and the input of every call that began and of every call that ended.
seen = {"most": 0, "began": [], "ended": []}

# What it knows: in one word, in a sentence, as JSON. The prompt decides which of them it says.
FACTS = {
    "Which city is the campus in?": ("Jaipur", "The campus is in Jaipur, near the old bus stand.", '{"city": "Jaipur", "pin": 302001}'),
    "What is the hostel fee?": ("42500", "For 2 terms of 5 months each the hostel fee is 42,500 rupees.", '{"fee": 42500, "mess": true}'),
    "When does the library close?": ("20:30", "The library closes at 20:30, and on Sunday it stays shut.", 'Here you are: {"closes": "20:30"}'),
    "How cold is the hill camp at night?": ("-4.5", "In December it is about -4.5 degrees.", '{"degrees": -4.5}'),
    "Is there a gym?": ("  yes\n", "Yes, there is a gym on floor 1.", '{"gym": true, "floor": 1}'),
    "What is the exam fee?": ("1200", "The exam fee is 1,200 rupees.", '{"fee": 1200}'),
    "Tell me the whole history": ("long", "It is a long story.", '{"story": "long"}'),
}
NOTHING = ("unknown", "I do not know.", "{}")

_now = 0
_exam_fee = 0
_count = threading.Lock()


def style_of(prompt):
    return 0 if "one word" in prompt.lower() else 2 if "json" in prompt.lower() else 1


def model(prompt, input):
    global _now, _exam_fee
    with _count:
        seen["began"].append(input)
        _now += 1
        seen["most"] = max(seen["most"], _now)
        _exam_fee += input == "What is the exam fee?"
        # The office that knows the exam fee is busy at first. Nobody has ever reached the warden.
        silent = "warden" in input or (input == "What is the exam fee?" and _exam_fee < 3)
    try:
        time.sleep(0.25 if input == "Tell me the whole history" else 0.02)
        if silent:
            raise RuntimeError("the model did not answer")
        room = re.fullmatch(r"Where is room (\d)(\d*)\?", input)
        if room:
            return (f"Floor {room[1]}", f"Room {room[1]}{room[2]} is on floor {room[1]}.", f'{{"floor": {room[1]}}}')[style_of(prompt)]
        return FACTS.get(input, NOTHING)[style_of(prompt)]
    finally:
        with _count:
            _now -= 1
            seen["ended"].append(input)
