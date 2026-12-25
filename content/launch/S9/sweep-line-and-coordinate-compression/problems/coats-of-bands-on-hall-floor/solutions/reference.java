import java.io.*;
import java.util.*;

public class Main {
    static long[] lengths(int size, int[] starts, int[] ends, int m) {
        Arrays.sort(starts, 0, m);
        Arrays.sort(ends, 0, m);
        long[] length = new long[m + 1];
        int cover = 0, last = 0;
        for (int a = 0, b = 0; b < m; ) {
            boolean opens = a < m && starts[a] < ends[b];
            int at = opens ? starts[a++] : ends[b++];
            length[cover] += at - last;  // viz: cut
            cover += opens ? 1 : -1;
            last = at;
        }
        length[0] += size - last;
        return length;
    }
    // bands[i] = {t, a, b}. Return the area with at least k coats.
    static long coatArea(int W, int H, int k, int[][] bands) {
        int n = bands.length;
        int[][] starts = new int[2][n];
        int[][] ends = new int[2][n];
        int[] m = new int[2];
        for (int[] band : bands) {
            int side = band[0] - 1;
            starts[side][m[side]] = band[1];
            ends[side][m[side]++] = band[2];
        }
        long[] across = lengths(W, starts[0], ends[0], m[0]);
        long[] down = lengths(H, starts[1], ends[1], m[1]);
        long[] atLeast = new long[down.length + 1];
        for (int j = down.length - 1; j >= 0; j--) atLeast[j] = atLeast[j + 1] + down[j];
        long area = 0;
        for (int i = 0; i < across.length; i++) {
            int need = Math.max(0, k - i);
            if (need < down.length) area += across[i] * atLeast[need];
        }
        return area;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int W = in.nextInt();
        int H = in.nextInt();
        int k = in.nextInt();
        int n = in.nextInt();
        int[][] bands = new int[n][3];
        for (int i = 0; i < n; i++)
            for (int j = 0; j < 3; j++) bands[i][j] = in.nextInt();
        System.out.println(coatArea(W, H, k, bands));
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
