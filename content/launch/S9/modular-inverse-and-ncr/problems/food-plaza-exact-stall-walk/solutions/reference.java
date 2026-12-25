import java.io.*;
import java.util.*;

public class Main {
    static final long MOD = 1000000007L;
    static long[] fact;
    static long[] inv;

    static long ways(int dx, int dy) {
        return fact[dx + dy] * inv[dx] % MOD * inv[dy] % MOD;
    }

    static long countWalks(int A, int B, int x1, int y1, int x2, int y2, int t) {
        int size = A + B;
        fact = new long[size + 1];
        inv = new long[size + 1];
        fact[0] = 1;
        for (int i = 1; i <= size; i++) fact[i] = fact[i - 1] * i % MOD;
        long base = fact[size], e = MOD - 2, r = 1;
        while (e > 0) {
            if ((e & 1) == 1) r = r * base % MOD;
            base = base * base % MOD;
            e >>= 1;
        }
        inv[size] = r;
        for (int i = size; i > 0; i--) inv[i - 1] = inv[i] * i % MOD;
        long total = 0, met = 0;
        int left = y2 - y1 + 1, below = x2 - x1 + 1;
        for (int k = 0; k < left + below; k++) {
            int ex = k < left ? x1 : x1 + (k - left);
            int ey = k < left ? y1 + k : y1;
            long before = k < left ? ways(x1 - 1, ey) : ways(ex, y1 - 1);
            if (t == 0) {
                met = (met + before * ways(A - ex, B - ey)) % MOD;
                continue;
            }
            long found = 0;
            int u = ex + t - 1 - (y2 - ey);
            if (ex <= u && u <= x2) found += ways(u - ex, y2 - ey) * ways(A - u, B - y2 - 1) % MOD;
            int v = ey + t - 1 - (x2 - ex);
            if (ey <= v && v <= y2) found += ways(x2 - ex, v - ey) * ways(A - x2 - 1, B - v) % MOD;
            total = (total + before * (found % MOD)) % MOD;  // viz: entry
        }
        if (t == 0) return (ways(A, B) - met + MOD) % MOD;
        return total;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int A = in.nextInt(), B = in.nextInt();
        int x1 = in.nextInt(), y1 = in.nextInt(), x2 = in.nextInt(), y2 = in.nextInt();
        int t = in.nextInt();
        System.out.println(countWalks(A, B, x1, y1, x2, y2, t));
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
