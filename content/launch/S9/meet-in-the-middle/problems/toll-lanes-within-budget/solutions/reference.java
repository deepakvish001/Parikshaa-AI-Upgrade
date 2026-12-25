import java.io.*;
import java.util.*;

public class Main {
    // a[] with add on every value, followed by b[] with add on every value
    static long[] join(long[] a, long[] b, long add) {
        long[] out = new long[a.length + b.length];
        for (int k = 0; k < a.length; k++) out[k] = a[k] + add;
        for (int k = 0; k < b.length; k++) out[a.length + k] = b[k] + add;
        return out;
    }
    static long countRoutes(int h, int w, long[][] g, long B) {
        int steps = h + w - 2;
        int mid = steps / 2;
        long[] none = new long[0];
        long[][] front = new long[h][0];
        long[][] back = new long[h][0];
        front[0] = new long[] {g[0][0]};
        for (int d = 1; d <= mid; d++) {
            long[][] grown = new long[h][0];
            for (int i = Math.max(0, d - w + 1); i <= Math.min(h - 1, d); i++) {
                grown[i] = join(front[i], i > 0 ? front[i - 1] : none, g[i][d - i]);
            }
            front = grown;  // viz: grow
        }
        back[h - 1] = new long[] {0};
        for (int d = steps - 1; d >= mid; d--) {
            long[][] grown = new long[h][0];
            for (int i = Math.max(0, d - w + 1); i <= Math.min(h - 1, d); i++) {
                long[] down = i + 1 < h ? join(back[i + 1], none, g[i + 1][d - i]) : none;
                long[] right = d - i + 1 < w ? join(back[i], none, g[i][d - i + 1]) : none;
                grown[i] = join(down, right, 0);
            }
            back = grown;
        }
        long total = 0;
        for (int i = Math.max(0, mid - w + 1); i <= Math.min(h - 1, mid); i++) {
            Arrays.sort(front[i]);
            Arrays.sort(back[i]);
            int j = back[i].length;
            for (long c : front[i]) {
                while (j > 0 && c + back[i][j - 1] > B) j--;
                total += j;
            }
            long here = total;  // viz: cell
        }
        return total;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int h = in.nextInt();
        int w = in.nextInt();
        long B = in.nextLong();
        long[][] g = new long[h][w];
        for (int i = 0; i < h; i++)
            for (int j = 0; j < w; j++) g[i][j] = in.nextLong();
        System.out.println(countRoutes(h, w, g, B));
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
