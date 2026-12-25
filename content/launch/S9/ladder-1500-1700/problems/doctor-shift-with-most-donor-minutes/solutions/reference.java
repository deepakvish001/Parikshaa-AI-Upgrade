import java.io.*;
import java.util.*;

public class Main {
    // Donor i stays from l[i] to r[i]; the shift lasts T minutes. Return the best total.
    static long bestShift(int n, long T, long[] l, long[] r) {
        long[] up = new long[2 * n];
        long[] down = new long[2 * n];
        for (int i = 0; i < n; i++) {
            up[2 * i] = l[i] - T;
            up[2 * i + 1] = r[i];
            down[2 * i] = r[i] - T;
            down[2 * i + 1] = l[i];
        }
        Arrays.sort(up);
        Arrays.sort(down);
        long value = 0, slope = 0, best = 0, last = Math.min(up[0], down[0]);
        int i = 0, j = 0;
        while (i < 2 * n || j < 2 * n) {
            boolean takeDown = i == 2 * n || (j < 2 * n && down[j] <= up[i]);
            long at = takeDown ? down[j++] : up[i++];
            value += slope * (at - last);  // viz: bend
            best = Math.max(best, value);
            slope += takeDown ? -1 : 1;
            last = at;
        }
        return best;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        long T = in.nextLong();
        long[] l = new long[n];
        long[] r = new long[n];
        for (int i = 0; i < n; i++) {
            l[i] = in.nextLong();
            r[i] = in.nextLong();
        }
        System.out.println(bestShift(n, T, l, r));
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
