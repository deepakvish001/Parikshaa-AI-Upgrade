import java.io.*;
import java.util.*;

public class Main {
    static long totalLongest(int n, int S) {
        long mod = 1000000007L;
        int size = n + S;
        long[] fact = new long[size + 1];
        long[] inv = new long[size + 1];
        fact[0] = 1;
        for (int i = 1; i <= size; i++) fact[i] = fact[i - 1] * i % mod;
        long base = fact[size], e = mod - 2, p = 1;
        while (e > 0) {
            if ((e & 1) == 1) p = p * base % mod;
            base = base * base % mod;
            e >>= 1;
        }
        inv[size] = p;
        for (int i = size; i > 0; i--) inv[i - 1] = inv[i] * i % mod;
        long[] rest = new long[S + 1];
        for (int r = 0; r <= S; r++) rest[r] = fact[r + n - 1] * inv[r] % mod * inv[n - 1] % mod;
        long total = 0;
        for (int j = 1; j <= Math.min(n, S); j++) {
            long ways = fact[n] * inv[j] % mod * inv[n - j] % mod;
            long inside = 0;
            for (int r = S - j; r >= 0; r -= j) inside = (inside + rest[r]) % mod;
            total = (total + (j % 2 == 1 ? ways : mod - ways) * inside) % mod;  // viz: counters
        }
        return total;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), S = in.nextInt();
        System.out.println(totalLongest(n, S));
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
