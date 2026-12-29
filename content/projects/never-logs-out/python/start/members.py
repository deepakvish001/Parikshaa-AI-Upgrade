# The members of the library, and their passwords. It is finished.
import hashlib
import hmac
import os


# Slow on purpose, for whoever tries many passwords. In life it would be slower still: here you want to try things out.
def _hash(password, salt):
    return hashlib.scrypt(password.encode(), salt=salt, n=4096, r=8, p=1, dklen=32)


def _kept(name, password):
    salt = os.urandom(16)
    return {"name": name, "salt": salt, "hash": _hash(password, salt)}


_members = {
    "riya@college.test": _kept("Riya", "mango-season-2026"),
    "aman@college.test": _kept("Aman", "slow-local-train"),
    "zoya@college.test": _kept("Zoya", "blue-umbrella-9"),
}
_nobody = _kept("", "nobody has this one")


def has(email):
    return email in _members


def name(email):
    return _members[email]["name"]


def check(email, password):
    """Is this the member's password? An email nobody has gets False, after the same work."""
    member = _members.get(email, _nobody)
    return hmac.compare_digest(_hash(password, member["salt"]), member["hash"]) and member is not _nobody


def set_password(email, password):
    _members[email] = _kept(name(email), password)
