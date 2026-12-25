import java.io.*;
import java.util.*;

public class Main {
    // Return how many t in [lo, hi] have (s + a*t) % m == x.
    static long visits(long m, long a, long s, long x, long lo, long hi) {
        long r0 = m, r1 = a, c0 = 0, c1 = 1;
        while (r1 != 0) {
            long q = r0 / r1, r = r0 - q * r1, c = c0 - q * c1;
            r0 = r1;
            r1 = r;
            c0 = c1;
            c1 = c;
        }
        long g = r0, need = (x - s + m) % m;
        if (need % g != 0) return 0;
        long step = m / g;
        long inverse = (c0 % step + step) % step;
        long first = need / g * inverse % step;
        long high = hi < first ? 0 : (hi - first) / step + 1;
        long below = lo - 1 < first ? 0 : (lo - 1 - first) / step + 1;
        return high - below;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int q = in.nextInt();
        StringBuilder out = new StringBuilder();
        while (q-- > 0) {
            long m = in.nextLong(), a = in.nextLong(), s = in.nextLong();
            long x = in.nextLong(), lo = in.nextLong(), hi = in.nextLong();
            out.append(visits(m, a, s, x, lo, hi)).append('\n');  // viz: ask
        }
        System.out.print(out);
    }
}

// Reads numbers fast. You only call in.nextInt() / in.nextLong() / in.next().
class In {
    private final BufferedReader br = new BufferedReader(new InputStreamReader(System.in));
    private StringTokenizer st;

    String next() throws IOException {
        while (st == null || !st.hasMoreTokens()) st = new StringTokenizer(br.readLine());
        return st.nextToken();
    }

    int nextInt() throws IOException { return Integer.parseInt(next()); }

    long nextLong() throws IOException { return Long.parseLong(next()); }
}
