import java.io.*;
import java.util.*;

public class Main {
    static final long MOD = 1000000007L;
    static long[] fact;
    static long[] inv;

    // ways from (a, b) to (i, j) that never have more pulls than pushes
    static long walks(int a, int b, int i, int j) {
        int di = i - a, dj = j - b, h = a - b;
        long path = inv[di] * inv[dj] % MOD;
        if (dj > h) path = (path - inv[di + h + 1] * inv[dj - h - 1] % MOD + MOD) % MOD;
        return fact[di + dj] * path % MOD;
    }

    static long countShunts(int n, int k, int[][] red) {
        int size = 2 * n + 1;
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
        Arrays.sort(red, (p, q) -> p[0] != q[0] ? p[0] - q[0] : p[1] - q[1]);
        int[][] points = Arrays.copyOf(red, k + 1);
        points[k] = new int[] {n, n};
        for (int t = 0; t < k; t++)
            if (red[t][0] == n && red[t][1] == n) return 0;
        long[] ways = new long[k + 1];
        for (int t = 0; t <= k; t++) {
            int i = points[t][0], j = points[t][1];
            long first = walks(0, 0, i, j);
            for (int u = 0; u < t; u++) {
                int a = points[u][0], b = points[u][1];
                if (b <= j) first = (first + (MOD - ways[u]) * walks(a, b, i, j)) % MOD;
            }
            ways[t] = first;  // viz: point
        }
        return ways[k];
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), k = in.nextInt();
        int[][] red = new int[k][2];
        for (int t = 0; t < k; t++) {
            red[t][0] = in.nextInt();
            red[t][1] = in.nextInt();
        }
        System.out.println(countShunts(n, k, red));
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
