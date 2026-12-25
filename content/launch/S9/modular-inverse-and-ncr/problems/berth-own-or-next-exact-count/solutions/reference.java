import java.io.*;
import java.util.*;

public class Main {
    static long countClose(int n, int k) {
        long mod = 1000000007L;
        int size = 2 * n;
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
        long total = 0;
        for (int j = k; j <= n; j++) {
            long chains = fact[2 * n - j] * inv[j] % mod * inv[2 * n - 2 * j] % mod;
            long pick = fact[j] * inv[k] % mod * inv[j - k] % mod;
            long term = chains * fact[n - j] % mod * pick % mod;
            total = (total + ((j - k) % 2 == 1 ? mod - term : term)) % mod;  // viz: fixed
        }
        return total;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), k = in.nextInt();
        System.out.println(countClose(n, k));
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
