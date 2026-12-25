import java.io.*;
import java.util.*;

public class Main {
    // a[i], b[i] are the bags of coach i now and wanted. Return the cost, or -1.
    static long soloCarries(long[] a, long[] b) {
        long n = a.length, total = 0, shift = 0;
        for (int i = 0; i < n; i++) {
            total += b[i] - a[i];
            shift = Math.floorMod(shift + i * (b[i] - a[i]), n);  // viz: coach
        }
        if (total != 0) return -1;
        return Math.min(shift, n - shift);
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        long[] a = new long[n];
        long[] b = new long[n];
        for (int i = 0; i < n; i++) a[i] = in.nextLong();
        for (int i = 0; i < n; i++) b[i] = in.nextLong();
        System.out.println(soloCarries(a, b));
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
