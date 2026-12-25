import java.io.*;
import java.util.*;

public class Main {
    // merges two lists sorted by (difference, total); row 0 is the difference, row 1 the total
    static long[][] join(long[][] a, long[][] b) {
        int m = a[0].length, k = b[0].length;
        long[][] out = new long[2][m + k];
        int i = 0, j = 0;
        for (int p = 0; p < m + k; p++) {
            boolean first = j >= k || (i < m && (a[0][i] < b[0][j] || (a[0][i] == b[0][j] && a[1][i] <= b[1][j])));
            out[0][p] = first ? a[0][i] : b[0][j];
            out[1][p] = first ? a[1][i++] : b[1][j++];
        }
        return out;
    }

    static long[][] shares(long[] w, int from, int to) {
        long[][] list = new long[2][1];
        for (int p = from; p < to; p++) {
            long x = w[p];
            int size = list[0].length;
            long[][] aman = new long[2][size];
            long[][] bittu = new long[2][size];
            for (int i = 0; i < size; i++) {
                aman[0][i] = list[0][i] - x;
                bittu[0][i] = list[0][i] + x;
                aman[1][i] = bittu[1][i] = list[1][i] + x;
            }
            list = join(join(aman, list), bittu);
        }
        return list;
    }
    static long heaviestShare(int n, long[] w, long d) {
        long[][] left = shares(w, 0, n / 2);
        long[][] right = shares(w, n / 2, n);
        long best = -1;
        int j = right[0].length - 1;
        for (int i = 0; i < left[0].length; i++) {
            long need = d - left[0][i];  // viz: pair
            while (j >= 0 && right[0][j] > need) j--;
            if (j >= 0 && right[0][j] == need) best = Math.max(best, left[1][i] + right[1][j]);
        }
        return best;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        long d = in.nextLong();
        long[] w = new long[n];
        for (int i = 0; i < n; i++) w[i] = in.nextLong();
        System.out.println(heaviestShare(n, w, d));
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
