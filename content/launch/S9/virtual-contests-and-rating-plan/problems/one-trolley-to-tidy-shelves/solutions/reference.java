import java.io.*;
import java.util.*;

public class Main {
    // a[i] parcels are on shelf i now, b[i] are wanted (0-based). Return the fewest steps.
    static long minSteps(int n, int c, int[] a, int[] b) {
        int last = 0;
        for (int i = 0; i < n; i++)
            if (a[i] != b[i]) last = i;
        long total = 0, surplus = 0;
        for (int i = 0; i < last; i++) {
            surplus += a[i] - b[i];
            long trips = Math.max(1L, (Math.abs(surplus) + c - 1) / c);  // viz: gap
            total += 2 * trips;
        }
        return total;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int c = in.nextInt();
        int[] a = new int[n];
        int[] b = new int[n];
        for (int i = 0; i < n; i++) a[i] = in.nextInt();
        for (int i = 0; i < n; i++) b[i] = in.nextInt();
        System.out.println(minSteps(n, c, a, b));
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
