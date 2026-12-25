import java.io.*;
import java.util.*;

public class Main {
    // a[i] is the number of rolls at counter i. Return the number of trips, or -1.
    static long minTrips(long[] a, long k) {
        long n = a.length, total = 0, low = a[0], high = a[0];
        for (long x : a) {
            total += x;
            low = Math.min(low, x);
            high = Math.max(high, x);
        }
        if (n == k) return low == high ? 0 : -1;
        long first = Math.max(high, (total - k * low + n - k - 1) / (n - k));
        for (long last = first; last < first + k; last++) {
            long rest = (n * last - total) % k;  // viz: check
            if (rest == 0) return (n * last - total) / k;
        }
        return -1;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int t = in.nextInt();
        StringBuilder out = new StringBuilder();
        while (t-- > 0) {
            int n = in.nextInt();
            long k = in.nextLong();
            long[] a = new long[n];
            for (int i = 0; i < n; i++) a[i] = in.nextLong();
            out.append(minTrips(a, k)).append('\n');
        }
        System.out.print(out);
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
