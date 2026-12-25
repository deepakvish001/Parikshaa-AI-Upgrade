import java.io.*;
import java.util.*;

public class Main {
    static final long MOD = 1000000007L;

    static long power(long b, long e) {
        long r = 1;
        for (; e > 0; e >>= 1, b = b * b % MOD)
            if ((e & 1) == 1) r = r * b % MOD;
        return r;
    }

    static long choose(long[] fact, long[] inv, int a, int b) {
        if (b > a) return 0;
        return fact[a] * inv[b] % MOD * inv[a - b] % MOD;
    }

    static int countPlans(int n, int k, int s) {
        long[] fact = new long[n + 1];
        long[] inv = new long[n + 1];
        fact[0] = 1;
        for (int i = 1; i <= n; i++) fact[i] = fact[i - 1] * i % MOD;
        inv[n] = power(fact[n], MOD - 2);
        for (int i = n; i > 0; i--) inv[i - 1] = inv[i] * i % MOD;
        long total = 0;
        for (int a = 0; a < k; a++) {
            long left = choose(fact, inv, s - 1, 2 * a + 1);
            long right = choose(fact, inv, n - s, 2 * (k - 1 - a) + 1);
            total = (total + left * right) % MOD;  // viz: split
        }
        return (int) total;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int k = in.nextInt();
        int s = in.nextInt();
        System.out.println(countPlans(n, k, s));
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
