import java.io.*;
import java.util.*;

public class Main {
    // acts are [l[i], r[i]], breaks are [a[j], b[j]]; all ends are included
    static int fewestPhotos(int[] l, int[] r, int[] a, int[] b) {
        int[][] raw = new int[a.length][];
        for (int j = 0; j < a.length; j++) raw[j] = new int[] {a[j], b[j]};
        Arrays.sort(raw, (x, y) -> Integer.compare(x[0], y[0]));
        int[] from = new int[a.length], to = new int[a.length];
        int size = 0;
        for (int[] x : raw) {
            if (size > 0 && x[0] <= (long) to[size - 1] + 1) to[size - 1] = Math.max(to[size - 1], x[1]);
            else {
                from[size] = x[0];
                to[size++] = x[1];
            }
        }
        Integer[] order = new Integer[l.length];
        for (int i = 0; i < l.length; i++) order[i] = i;
        Arrays.sort(order, (x, y) -> Integer.compare(r[x], r[y]));
        int photos = 0, last = 0;
        for (int k = 0; k < order.length; k++) {
            int begin = l[order[k]], t = r[order[k]];  // viz: act
            if (begin <= last) continue;
            int lo = 0, hi = size;
            while (lo < hi) {
                int mid = (lo + hi) / 2;
                if (from[mid] <= t) lo = mid + 1;
                else hi = mid;
            }
            if (lo > 0 && to[lo - 1] >= t) t = from[lo - 1] - 1;
            if (t < begin) return -1;
            photos++; last = t;  // viz: shot
        }
        return photos;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), m = in.nextInt();
        int[] l = new int[n], r = new int[n], a = new int[m], b = new int[m];
        for (int i = 0; i < n; i++) {
            l[i] = in.nextInt();
            r[i] = in.nextInt();
        }
        for (int j = 0; j < m; j++) {
            a[j] = in.nextInt();
            b[j] = in.nextInt();
        }
        System.out.println(fewestPhotos(l, r, a, b));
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
