import java.io.*;
import java.util.*;

public class Main {
    // x, y: sprint and jump points. Return the expected number of calls modulo 998244353.
    static int expectedCalls(int n, int[] x, int[] y) {
        final long MOD = 998244353;
        final int TOP = 1000000;
        long[] inv = new long[n + 1];
        inv[1] = 1;
        for (int i = 2; i <= n; i++) inv[i] = (MOD - (MOD / i) * inv[(int) (MOD % i)] % MOD) % MOD;
        int[] tree = new int[TOP + 1];
        long[] order = new long[n];
        for (int i = 0; i < n; i++) order[i] = (long) (TOP - x[i]) * (1 << 20) + i;
        Arrays.sort(order);
        long total = 0;
        for (int start = 0, end = 0; start < n; start = end) {
            for (; end < n && (order[end] >> 20) == (order[start] >> 20); end++)
                for (int at = TOP + 1 - y[(int) (order[end] & 1048575)]; at <= TOP; at += at & -at) tree[at]++;
            for (int j = start; j < end; j++) {
                int d = 0;
                for (int at = TOP + 1 - y[(int) (order[j] & 1048575)]; at > 0; at &= at - 1) d += tree[at];
                total += inv[d];  // viz: chance
            }
        }
        return (int) (total % MOD);
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int[] x = new int[n], y = new int[n];
        for (int i = 0; i < n; i++) {
            x[i] = in.nextInt();
            y[i] = in.nextInt();
        }
        System.out.println(expectedCalls(n, x, y));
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
