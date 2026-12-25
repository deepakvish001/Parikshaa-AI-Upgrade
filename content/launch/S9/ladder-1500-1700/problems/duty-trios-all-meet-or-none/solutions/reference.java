import java.io.*;
import java.util.*;

public class Main {
    // How many values of the sorted array are smaller than x.
    static int below(int[] a, long x) {
        int lo = 0, hi = a.length;
        while (lo < hi) {
            int mid = (lo + hi) / 2;
            if (a[mid] < x) lo = mid + 1;
            else hi = mid;
        }
        return lo;
    }

    static long fairTrios(int n, int[] l, int[] r) {
        int[] starts = l.clone(), ends = r.clone();
        Arrays.sort(starts);
        Arrays.sort(ends);
        long mixed = 0;
        for (int i = 0; i < n; i++) {
            long before = below(ends, l[i]);
            long after = n - below(starts, r[i] + 1L);
            long d = n - 1 - before - after;
            mixed += d * (n - 1 - d);  // viz: driver
        }
        return (long) n * (n - 1) * (n - 2) / 6 - mixed / 2;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int[] l = new int[n], r = new int[n];
        for (int i = 0; i < n; i++) {
            l[i] = in.nextInt();
            r[i] = in.nextInt();
        }
        System.out.println(fairTrios(n, l, r));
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
