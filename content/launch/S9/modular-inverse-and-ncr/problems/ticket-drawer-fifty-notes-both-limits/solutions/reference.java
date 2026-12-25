import java.io.*;
import java.util.*;

public class Main {
    static long countQueues(int a, int b, int s, int c) {
        if (s + a - b < 0 || s + a - b > c) return 0;
        long mod = 1000000007L;
        int n = a + b;
        long[] fact = new long[n + 1];
        long[] inv = new long[n + 1];
        fact[0] = 1;
        for (int i = 1; i <= n; i++) fact[i] = fact[i - 1] * i % mod;
        long base = fact[n], e = mod - 2, p = 1;
        while (e > 0) {
            if ((e & 1) == 1) p = p * base % mod;
            base = base * base % mod;
            e >>= 1;
        }
        inv[n] = p;
        for (int i = n; i > 0; i--) inv[i - 1] = inv[i] * i % mod;
        int step = c + 2;
        long total = 0;
        for (int side = 0; side < 2; side++) {
            int first = side == 0 ? a : b - s - 1;
            for (int r = Math.floorMod(first, step); r <= n; r += step) {
                long term = fact[n] * inv[r] % mod * inv[n - r] % mod;
                total = (total + (side == 0 ? term : mod - term)) % mod;  // viz: image
            }
        }
        return total;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int a = in.nextInt(), b = in.nextInt(), s = in.nextInt(), c = in.nextInt();
        System.out.println(countQueues(a, b, s, c));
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
