# The canteen's paper roll. It is finished. Like every printer, it takes a moment.
import time


def log(text):
    time.sleep(0.02)
    with open("taps.log", "a", encoding="utf-8") as f:
        f.write(text + "\n")
