# The warden's register: who lives here, and what they eat. It is finished. It lies in another house, so asking takes a moment.
import time

DIETS = {
    "veg": ["riya", "kabir", "meera", "tara", "ishan", "neel"],
    "egg": ["aman", "zoya", "dev", "farah"],
    "jain": ["veer", "jinal"],
}


def diet_of(student):
    """What a student eats: "veg", "egg" or "jain". None for somebody who does not live here."""
    time.sleep(0.02)
    return next((diet for diet, students in DIETS.items() if student in students), None)
