import java.io.*;
import java.util.*;

public class Main {
    // Cut c into blocks of at least L distinct numbers. Return the count mod 1000000007.
    static long countPackings(int n, int L, int[] c) {
        long MOD = 1000000007L;
        long[] ways = new long[n + 1];
        long[] prefix = new long[n + 2];
        ways[0] = 1;
        prefix[1] = 1;
        int[] seen = new int[1000001];
        int low = 0;
        for (int i = 1; i <= n; i++) {
            int x = c[i - 1];
            low = Math.max(low, seen[x]);
            seen[x] = i;
            int high = i - L;
            if (high >= low) ways[i] = (prefix[high + 1] - prefix[low] + MOD) % MOD;
            prefix[i + 1] = (prefix[i] + ways[i]) % MOD;  // viz: strip
        }
        return ways[n];
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int L = in.nextInt();
        int[] c = new int[n];
        for (int i = 0; i < n; i++) c[i] = in.nextInt();
        System.out.println(countPackings(n, L, c));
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
