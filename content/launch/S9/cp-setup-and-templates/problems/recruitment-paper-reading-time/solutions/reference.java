import java.io.*;
import java.util.*;

public class Main {
    // a[i] minutes to solve question i, p[i] its marks. Return the most marks.
    static long bestMarks(int T, int r, int[] a, int[] p) {
        long[] table = new long[T + 1];
        long best = 0;
        for (int k = 1; k <= a.length; k++) {
            int need = a[k - 1];
            for (int c = T; c >= need; c--) table[c] = Math.max(table[c], table[c - need] + p[k - 1]);
            long room = T - (long) r * k;
            if (room >= 0) {
                best = Math.max(best, table[(int) room]);  // viz: stop
            }
        }
        return best;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int t = in.nextInt();
        while (t-- > 0) {
            int n = in.nextInt();
            int T = in.nextInt();
            int r = in.nextInt();
            int[] a = new int[n];
            int[] p = new int[n];
            for (int i = 0; i < n; i++) {
                a[i] = in.nextInt();
                p[i] = in.nextInt();
            }
            System.out.println(bestMarks(T, r, a, p));
        }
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
