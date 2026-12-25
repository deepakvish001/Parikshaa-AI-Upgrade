import java.io.*;
import java.util.*;

public class Main {
    static long walkGates(int[] a, int lo, int hi, int gate) {
        if (hi - lo < 2 || gate == 30) return 0;
        int mid = lo;
        for (int i = lo; i < hi; i++) {
            if (((a[i] >> gate) & 1) == 0) {
                int t = a[i];
                a[i] = a[mid];
                a[mid++] = t;
            }
        }
        long here = (long) (mid - lo) * (hi - mid) * (1L << gate);  // viz: part
        return here + walkGates(a, lo, mid, gate + 1) + walkGates(a, mid, hi, gate + 1);
    }

    static long splitScore(int[] codes) {
        return walkGates(codes.clone(), 0, codes.length, 0);
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int[] codes = new int[n];
        for (int i = 0; i < n; i++) codes[i] = in.nextInt();
        System.out.println(splitScore(codes));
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
