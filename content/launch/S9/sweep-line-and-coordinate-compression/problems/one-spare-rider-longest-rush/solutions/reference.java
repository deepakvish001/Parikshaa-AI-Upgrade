import java.io.*;
import java.util.*;

public class Main {
    static final long INF = 1000000000000000000L;

    static long windowsFromStarts(long[] s, long[] e, boolean[] wall, int m, long d) {
        long best = 0;
        int j = 0;
        for (int i = 1; i < m; i++) {
            if (wall[i]) continue;
            long end = s[i] + d;
            j = Math.max(j, i);
            while (!wall[j] && e[j] <= end) j++;
            long stop = wall[j] ? s[j] : Math.max(s[j], end);
            best = Math.max(best, stop - e[i - 1]);  // viz: window
        }
        return best;
    }
    // shifts[i] = {l, r}. Return the longest service time with one spare of d minutes.
    static long longestRun(int[][] shifts, int k, int d) {
        int n = shifts.length;
        int[] starts = new int[n];
        int[] ends = new int[n];
        for (int i = 0; i < n; i++) {
            starts[i] = shifts[i][0];
            ends[i] = shifts[i][1];
        }
        Arrays.sort(starts);
        Arrays.sort(ends);
        long[] s = new long[2 * n + 2];
        long[] e = new long[2 * n + 2];
        boolean[] wall = new boolean[2 * n + 2];
        int m = 0, cover = 0, a = 0, b = 0;
        long last = -INF;
        while (b < n) {
            int t = a < n ? Math.min(starts[a], ends[b]) : ends[b];
            if (cover < k) {
                s[m] = last;
                e[m] = t;
                wall[m++] = cover < k - 1;
            }
            while (a < n && starts[a] == t) { cover++; a++; }
            while (b < n && ends[b] == t) { cover--; b++; }  // viz: event
            last = t;
        }
        s[m] = last;
        e[m] = INF;
        wall[m++] = cover < k - 1;
        long best = 0;
        for (int i = 1; i < m; i++) best = Math.max(best, s[i] - e[i - 1]);
        long[] ms = new long[m];
        long[] me = new long[m];
        boolean[] mw = new boolean[m];
        for (int i = 0; i < m; i++) {
            ms[i] = -e[m - 1 - i];
            me[i] = -s[m - 1 - i];
            mw[i] = wall[m - 1 - i];
        }
        best = Math.max(best, windowsFromStarts(s, e, wall, m, d));
        best = Math.max(best, windowsFromStarts(ms, me, mw, m, d));
        return best;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int k = in.nextInt();
        int d = in.nextInt();
        int[][] shifts = new int[n][2];
        for (int i = 0; i < n; i++) {
            shifts[i][0] = in.nextInt();
            shifts[i][1] = in.nextInt();
        }
        System.out.println(longestRun(shifts, k, d));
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
