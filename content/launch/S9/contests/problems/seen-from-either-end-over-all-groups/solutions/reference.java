import java.io.*;
import java.util.*;

public class Main {
    static final long MOD = 998244353;

    static int seenTotal(int n, int[] h) {
        int top = 0;
        for (int x : h) top = Math.max(top, x);
        int[] left = new int[n], right = new int[n];
        for (int side = 0; side < 2; side++) {
            int[] tree = new int[top + 1];
            for (int seen = 0; seen < n; seen++) {
                int at = side == 0 ? seen : n - 1 - seen;
                int smaller = 0;
                for (int i = h[at] - 1; i > 0; i &= i - 1) smaller += tree[i];
                (side == 0 ? left : right)[at] = seen - smaller;
                for (int i = h[at]; i <= top; i += i & -i) tree[i]++;
            }
        }
        long[] power = new long[n];
        power[0] = 1;
        for (int i = 1; i < n; i++) power[i] = power[i - 1] * 2 % MOD;
        long total = 0;
        for (int i = 0; i < n; i++) {
            long add = power[n - 1 - left[i]] + power[n - 1 - right[i]] - power[n - 1 - left[i] - right[i]];  // viz: add
            total = (total + add + MOD) % MOD;
        }
        return (int) total;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int[] h = new int[n];
        for (int i = 0; i < n; i++) h[i] = in.nextInt();
        System.out.println(seenTotal(n, h));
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
