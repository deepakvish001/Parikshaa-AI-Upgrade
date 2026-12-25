import java.io.*;
import java.util.*;

public class Main {
    // Count the stretches of length >= L whose sum is divisible by m.
    static long bundleStretches(int n, int L, int m, int[] a) {
        long[] rem = new long[n + 1];
        for (int i = 0; i < n; i++) rem[i + 1] = Math.floorMod(rem[i] + a[i], (long) m);
        HashMap<Long, Integer> seen = new HashMap<>();
        long total = 0;
        for (int j = L; j <= n; j++) {
            seen.merge(rem[j - L], 1, Integer::sum);
            total += seen.getOrDefault(rem[j], 0);  // viz: end
        }
        return total;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), L = in.nextInt(), m = in.nextInt();
        int[] a = new int[n];
        for (int i = 0; i < n; i++) a[i] = in.nextInt();
        System.out.println(bundleStretches(n, L, m, a));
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
