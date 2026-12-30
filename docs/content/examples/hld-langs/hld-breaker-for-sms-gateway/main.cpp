class Breaker {
    //> public: ~     Breaker(int limit, int rest, int probes) { ~         // TODO: the settings, and the state it starts in ~     } ~  ~     long long allow(int now) { ~         return 1; ~     } ~  ~     void done(int now, bool ok, long long token) { ~     }
    enum State { CLOSED, OPEN, HALF };

    int limit, rest, probes;
    State state = CLOSED;
    int since = 0, bad = 0, good = 0, given = 0;
    long long round_ = 1;

    // Every change of state goes through here, so no count of the old state is left over.
    void enter(State next, int now) {
        state = next;
        since = now;
        round_++;
        bad = good = given = 0;
    }

public:
    Breaker(int limit, int rest, int probes) : limit(limit), rest(rest), probes(probes) {}

    long long allow(int now) {
        if (state == OPEN && now - since >= rest) enter(HALF, now);
        if (state == OPEN || (state == HALF && given == probes)) return 0;
        given++;
        return round_;
    }

    void done(int now, bool ok, long long token) {
        if (token != round_) return;
        if (!ok) {
            bad++;
            if (state == HALF || bad == limit) enter(OPEN, now);
            return;
        }
        bad = 0;
        good++;
        if (state == HALF && good == probes) enter(CLOSED, now);
    }
    //<
};

// ---- The program around your class. ----
int main() {
    int q, limit, rest, probes;
    cin >> q >> limit >> rest >> probes;
    Breaker breaker(limit, rest, probes);
    map<string, long long> tokens;
    for (int i = 1; i < q; i++) {
        string kind, name;
        int now;
        cin >> kind >> now >> name;
        if (kind == "ask") {
            long long token = breaker.allow(now);
            if (token != 0) tokens[name] = token;
            cout << name << (token != 0 ? " sent\n" : " refused\n");
        } else if (tokens.count(name)) {
            long long token = tokens[name];
            tokens.erase(name);
            breaker.done(now, kind == "ok", token);
        }
    }
}
