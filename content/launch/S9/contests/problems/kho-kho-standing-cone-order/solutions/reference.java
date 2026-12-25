import java.io.*;
import java.util.*;

public class Main {
    static int[] standingCones(int[][] flips, int[] asks) {
        int[] points = new int[2 * flips.length];
        for (int i = 0; i < flips.length; i++) {
            points[2 * i] = flips[i][0];
            points[2 * i + 1] = flips[i][1] + 1;
        }
        java.util.Arrays.sort(points);
        int blocks = flips.length;
        long[] total = new long[blocks + 1];
        for (int i = 0; i < blocks; i++) total[i + 1] = total[i] + points[2 * i + 1] - points[2 * i];  // viz: block
        int[] answers = new int[asks.length];
        for (int j = 0; j < asks.length; j++) {
            int k = asks[j];
            int lo = 0, hi = blocks;
            while (lo < hi) {
                int mid = (lo + hi) / 2;
                if (total[mid + 1] >= k) hi = mid;
                else lo = mid + 1;
            }
            answers[j] = lo < blocks ? (int) (points[2 * lo] + k - total[lo] - 1) : -1;  // viz: ask
        }
        return answers;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int q = in.nextInt();
        int[][] flips = new int[n][2];
        for (int[] f : flips) {
            f[0] = in.nextInt();
            f[1] = in.nextInt();
        }
        int[] asks = new int[q];
        for (int i = 0; i < q; i++) asks[i] = in.nextInt();
        StringBuilder out = new StringBuilder();
        for (int x : standingCones(flips, asks)) out.append(x).append(' ');
        System.out.println(out);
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
