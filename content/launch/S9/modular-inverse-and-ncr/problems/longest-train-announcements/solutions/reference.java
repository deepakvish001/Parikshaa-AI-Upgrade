import java.io.*;
import java.util.*;

public class Main {
    // Return the expected sum of the announced lengths, mod 1000000007.
    static long announcedCoaches(int n, int[] a) {
        final long MOD = 1000000007L;
        long[] inverse = new long[n + 1];
        inverse[1] = 1;
        for (int i = 2; i <= n; i++) inverse[i] = (MOD - MOD / i) * inverse[(int) (MOD % i)] % MOD;
        java.util.Arrays.sort(a);
        long total = 0, share = 0;
        for (int i = 0; i < n; i++) {
            if (i == 0 || a[i] != a[i - 1]) share = inverse[n - i];
            total = (total + a[i] * share) % MOD;  // viz: add
        }
        return total;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int[] a = new int[n];
        for (int i = 0; i < n; i++) a[i] = in.nextInt();
        System.out.println(announcedCoaches(n, a));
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
