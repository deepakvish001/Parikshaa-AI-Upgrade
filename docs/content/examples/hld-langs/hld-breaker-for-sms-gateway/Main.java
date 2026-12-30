class Breaker {
    //> Breaker(int limit, int rest, int probes) { ~     // TODO: the settings, and the state it starts in ~ } ~ long allow(int now) { ~     return 1; ~ } ~ void done(int now, boolean ok, long token) { ~ }
    private enum State { CLOSED, OPEN, HALF }

    private final int limit, rest, probes;
    private State state;
    private int since, bad, good, given;
    private long round = 0;

    Breaker(int limit, int rest, int probes) {
        this.limit = limit;
        this.rest = rest;
        this.probes = probes;
        enter(State.CLOSED, 0);
    }

    /** Every change of state goes through here, so no count of the old state is left over. */
    private void enter(State next, int now) {
        state = next;
        since = now;
        round++;
        bad = good = given = 0;
    }

    long allow(int now) {
        if (state == State.OPEN && now - since >= rest) enter(State.HALF, now);
        if (state == State.OPEN || (state == State.HALF && given == probes)) return 0;
        given++;
        return round;
    }

    void done(int now, boolean ok, long token) {
        if (token != round) return;
        if (!ok) {
            bad++;
            if (state == State.HALF || bad == limit) enter(State.OPEN, now);
            return;
        }
        bad = 0;
        good++;
        if (state == State.HALF && good == probes) enter(State.CLOSED, now);
    }
    //<
}

// ---- The program around your class. ----
public class Main {
    public static void main(String[] args) throws IOException {
        BufferedReader in = new BufferedReader(new InputStreamReader(System.in));
        int q = Integer.parseInt(in.readLine().trim());
        String[] s = in.readLine().split(" ");
        Breaker breaker = new Breaker(Integer.parseInt(s[0]), Integer.parseInt(s[1]), Integer.parseInt(s[2]));
        Map<String, Long> tokens = new HashMap<>();
        StringBuilder out = new StringBuilder();
        for (int i = 1; i < q; i++) {
            String[] w = in.readLine().split(" ");
            int now = Integer.parseInt(w[1]);
            if (w[0].equals("ask")) {
                long token = breaker.allow(now);
                if (token != 0) tokens.put(w[2], token);
                out.append(w[2]).append(token != 0 ? " sent\n" : " refused\n");
            } else if (tokens.containsKey(w[2])) {
                breaker.done(now, w[0].equals("ok"), tokens.remove(w[2]));
            }
        }
        System.out.print(out);
    }
}
