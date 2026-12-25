import java.io.*;
import java.util.*;

public class Main {
    static long countSeatings(int n, int b, int m, int k) {
        long mod = 1000000007L;
        long[] fact = new long[b + 1];
        long[] inv = new long[b + 1];
        fact[0] = 1;
        for (int i = 1; i <= b; i++) fact[i] = fact[i - 1] * i % mod;
        long base = fact[b], e = mod - 2, r = 1;
        while (e > 0) {
            if ((e & 1) == 1) r = r * base % mod;
            base = base * base % mod;
            e >>= 1;
        }
        inv[b] = r;
        for (int i = b; i > 0; i--) inv[i - 1] = inv[i] * i % mod;
        int rest = m - k;
        long total = 0;
        for (int i = 0; i <= rest; i++) {
            long ways = fact[rest] * inv[i] % mod * inv[rest - i] % mod;
            long term = ways * fact[b - k - i] % mod;
            total = (total + (i % 2 == 1 ? mod - term : term)) % mod;  // viz: term
        }
        long choose = fact[m] * inv[k] % mod * inv[rest] % mod;
        return choose * total % mod * inv[b - n] % mod;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), b = in.nextInt(), m = in.nextInt(), k = in.nextInt();
        System.out.println(countSeatings(n, b, m, k));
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
