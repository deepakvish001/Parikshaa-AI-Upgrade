import java.io.*;
import java.util.*;

public class Main {
    static final long MOD = 1000000007L;
    static final int TOP = 200005;
    static long[] fact = new long[TOP], inv = new long[TOP];

    static long choose(long x, long y) {
        if (x < 0 || y > x) return 0;
        return fact[(int) x] * inv[(int) y] % MOD * inv[(int) (x - y)] % MOD;
    }

    // One plan per index. Return the list of counts modulo 1000000007.
    static long[] layouts(int[] l, int[] r, int[] k, int[] d) {
        fact[0] = 1;
        for (int i = 1; i < TOP; i++) fact[i] = fact[i - 1] * i % MOD;
        long base = fact[TOP - 1], e = MOD - 2, out = 1;
        while (e > 0) {
            if ((e & 1) == 1) out = out * base % MOD;
            base = base * base % MOD;
            e >>= 1;
        }
        inv[TOP - 1] = out;
        for (int i = TOP - 1; i > 0; i--) inv[i - 1] = inv[i] * i % MOD;
        long[] answers = new long[l.length];
        for (int j = 0; j < l.length; j++) {
            long shift = (long) (k[j] - 1) * d[j];
            long low = l[j] - shift, high = r[j] - shift;
            answers[j] = (choose(high + 1, k[j] + 1) - choose(low, k[j] + 1) + MOD) % MOD;  // viz: plan
        }
        return answers;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int q = in.nextInt();
        int[] l = new int[q], r = new int[q], k = new int[q], d = new int[q];
        for (int j = 0; j < q; j++) {
            l[j] = in.nextInt();
            r[j] = in.nextInt();
            k[j] = in.nextInt();
            d[j] = in.nextInt();
        }
        StringBuilder out = new StringBuilder();
        for (long x : layouts(l, r, k, d)) out.append(x).append('\n');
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
