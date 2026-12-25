import java.io.*;
import java.util.*;

public class Main {
    static long totalRefills(int n, int k, int L, int[] x) {
        if (k < 2) return 0;
        long mod = 1000000007L;
        long[] fact = new long[n + 1];
        long[] inv = new long[n + 1];
        fact[0] = 1;
        for (int i = 1; i <= n; i++) fact[i] = fact[i - 1] * i % mod;
        long base = fact[n], e = mod - 2, r = 1;
        while (e > 0) {
            if ((e & 1) == 1) r = r * base % mod;
            base = base * base % mod;
            e >>= 1;
        }
        inv[n] = r;
        for (int i = n; i > 0; i--) inv[i - 1] = inv[i] * i % mod;
        long total = 0;
        int far = 0;
        for (int j = 0; j < n; j++) {
            while (x[j] - x[far] > L) far++;
            int a = n - 1 - j + far;
            int c = n - 1 - j;
            long add = k - 1 > a ? 0 : fact[a] * inv[k - 1] % mod * inv[a - k + 1] % mod;
            if (k - 1 <= c) add -= fact[c] * inv[k - 1] % mod * inv[c - k + 1] % mod;
            total = (total + add + mod) % mod;  // viz: station
        }
        return total;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), k = in.nextInt(), L = in.nextInt();
        int[] x = new int[n];
        for (int i = 0; i < n; i++) x[i] = in.nextInt();
        System.out.println(totalRefills(n, k, L, x));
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
