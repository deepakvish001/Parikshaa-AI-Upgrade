import java.io.*;
import java.util.*;

public class Main {
    // sorted sums of the valid sets of w[from..to); group = 2 * first taken + last taken
    static long[][] arcSums(long[] w, int from, int to) {
        long[][] groups = {{0}, {}, {}, {w[from]}};
        for (int p = from + 1; p < to; p++) {
            long[][] fresh = new long[4][];
            for (int first = 0; first < 2; first++) {
                long[] off = groups[2 * first];
                long[] on = groups[2 * first + 1];
                long[] skipped = new long[off.length + on.length];
                int a = 0, b = 0;
                for (int k = 0; k < skipped.length; k++) {
                    if (b >= on.length || (a < off.length && off[a] <= on[b])) skipped[k] = off[a++];
                    else skipped[k] = on[b++];
                }
                long[] taken = new long[off.length];
                for (int k = 0; k < off.length; k++) taken[k] = off[k] + w[p];
                fresh[2 * first] = skipped;
                fresh[2 * first + 1] = taken;
            }
            groups = fresh;
        }
        return groups;
    }
    static long bestLoad(int n, long[] w, long c) {
        int half = n / 2;
        long[][] left = arcSums(w, 0, half);
        long[][] right = arcSums(w, half, n);
        long best = 0;
        for (int L = 0; L < 4; L++) {
            for (int R = 0; R < 4; R++) {
                if (((L & 1) != 0 && (R >> 1) != 0) || ((R & 1) != 0 && (L >> 1) != 0)) {
                    continue;  // viz: clash
                }
                int j = right[R].length - 1;
                for (long s : left[L]) {
                    while (j >= 0 && s + right[R][j] > c) j--;
                    if (j < 0) break;
                    best = Math.max(best, s + right[R][j]);
                }
                long after = best;  // viz: pair
            }
        }
        return best;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        long c = in.nextLong();
        long[] w = new long[n];
        for (int i = 0; i < n; i++) w[i] = in.nextLong();
        System.out.println(bestLoad(n, w, c));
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
