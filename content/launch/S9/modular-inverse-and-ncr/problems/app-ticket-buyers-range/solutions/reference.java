import java.io.*;
import java.util.*;

public class Main {
    static final long MOD = 1000000007L;

    static long power(long base, long e) {
        long out = 1;
        while (e > 0) {
            if ((e & 1) == 1) out = out * base % MOD;
            base = base * base % MOD;
            e >>= 1;
        }
        return out;
    }

    // Return for every question the probability that the app users are in [lo[k], hi[k]], mod 1000000007.
    static long[] chances(int n, int a, int b, int[] lo, int[] hi) {
        long x = a * power(b, MOD - 2) % MOD;
        long y = (1 - x + MOD) % MOD;
        long[] fact = new long[n + 1], inv = new long[n + 1], xs = new long[n + 1], ys = new long[n + 1];
        long[] before = new long[n + 2];
        fact[0] = 1;
        for (int i = 1; i <= n; i++) fact[i] = fact[i - 1] * i % MOD;
        inv[n] = power(fact[n], MOD - 2);
        for (int i = n; i > 0; i--) inv[i - 1] = inv[i] * i % MOD;
        xs[0] = 1;
        ys[0] = 1;
        for (int i = 1; i <= n; i++) {
            xs[i] = xs[i - 1] * x % MOD;
            ys[i] = ys[i - 1] * y % MOD;
        }
        for (int i = 0; i <= n; i++) {
            long term = fact[n] * inv[i] % MOD * inv[n - i] % MOD * xs[i] % MOD * ys[n - i] % MOD;
            before[i + 1] = (before[i] + term) % MOD;  // viz: term
        }
        long[] answers = new long[lo.length];
        for (int k = 0; k < lo.length; k++) answers[k] = (before[hi[k] + 1] - before[lo[k]] + MOD) % MOD;
        return answers;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), a = in.nextInt(), b = in.nextInt(), q = in.nextInt();
        int[] lo = new int[q], hi = new int[q];
        for (int k = 0; k < q; k++) {
            lo[k] = in.nextInt();
            hi[k] = in.nextInt();
        }
        StringBuilder out = new StringBuilder();
        for (long v : chances(n, a, b, lo, hi)) out.append(v).append('\n');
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
