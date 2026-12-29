# Who is asking. It is finished. In life these keys come from a login.
import re

PEOPLE = {
    "key-riya": {"id": "riya", "role": "student", "subjects": []},
    "key-aman": {"id": "aman", "role": "student", "subjects": []},
    "key-zoya": {"id": "zoya", "role": "student", "subjects": []},
    "key-iyer": {"id": "iyer", "role": "teacher", "subjects": ["maths", "statistics"]},
    "key-khan": {"id": "khan", "role": "teacher", "subjects": ["physics"]},
    "key-office": {"id": "office", "role": "office", "subjects": []},
}


def who_is(header):
    """The person behind "Bearer key-riya", or None."""
    key = re.fullmatch(r"Bearer ([\w-]+)", header or "")
    return PEOPLE.get(key[1]) if key else None
