import java.io.*;
import java.util.*;

public class Main {
    static final long MOD = 1000000007L;

    static long power(long base, long e) {
        long result = 1;
        for (; e > 0; e >>= 1, base = base * base % MOD)
            if ((e & 1) == 1) result = result * base % MOD;
        return result;
    }

    static long countOrders(int n, int[] wins) {
        long[] fact = new long[n + 1], inverse = new long[n + 1], ways = new long[n + 2];
        fact[0] = 1;
        for (int i = 1; i <= n; i++) fact[i] = fact[i - 1] * i % MOD;
        inverse[n] = power(fact[n], MOD - 2);
        for (int i = n; i > 0; i--) inverse[i - 1] = inverse[i] * i % MOD;
        ways[n + 1] = 1;
        long reach = 1;
        int forced = n + 1;
        for (int p = n; p >= 1; p--) {
            int w = wins[p - 1];
            if (w == -1) {
                ways[p] = reach;
            } else {
                int q = p > 1 ? p + w : w + 2;
                if (p < q && q <= forced) ways[p] = ways[q] * fact[q - 2] % MOD * inverse[p - 1] % MOD;
            }
            if (w > 0) {
                reach = ways[p];
                forced = p;
            } else {
                reach = (reach * (p - 1) + ways[p]) % MOD;  // viz: fold
            }
        }
        return ways[1];
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int[] wins = new int[n];
        for (int i = 0; i < n; i++) wins[i] = in.nextInt();
        System.out.println(countOrders(n, wins));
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
