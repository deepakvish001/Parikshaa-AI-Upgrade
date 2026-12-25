import java.io.*;
import java.util.*;

public class Main {
    static long gcdOf(long a, long b) {
        while (b != 0) {
            long r = a % b;
            a = b;
            b = r;
        }
        return Math.abs(a);
    }

    // Return a string with 'Y' or 'N' for every target.
    static String canStop(long[] p, long x, long[] targets) {
        long g = 0;
        for (long post : p) g = gcdOf(g, Math.abs(post - p[0]));
        g *= 2;
        long other = 2 * p[0] - x;
        StringBuilder out = new StringBuilder();
        for (long y : targets) {
            boolean ok = g != 0 ? (y - x) % g == 0 || (y - other) % g == 0 : y == x || y == other;
            out.append(ok ? 'Y' : 'N');  // viz: ask
        }
        return out.toString();
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), q = in.nextInt();
        long x = in.nextLong();
        long[] p = new long[n];
        long[] targets = new long[q];
        for (int i = 0; i < n; i++) p[i] = in.nextLong();
        for (int i = 0; i < q; i++) targets[i] = in.nextLong();
        System.out.println(canStop(p, x, targets));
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
