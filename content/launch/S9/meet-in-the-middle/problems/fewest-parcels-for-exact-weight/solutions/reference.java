import java.io.*;
import java.util.*;

public class Main {
    // every set of w[from..to) as one number: weight * 64 + how many items, in sorted order
    static long[] sortedKeys(long[] w, int from, int to) {
        long[] keys = {0};
        for (int p = from; p < to; p++) {
            long add = w[p] * 64 + 1;
            int size = keys.length;
            long[] merged = new long[size * 2];
            int a = 0, b = 0;
            for (int k = 0; k < merged.length; k++) {
                if (b >= size || (a < size && keys[a] <= keys[b] + add)) merged[k] = keys[a++];
                else merged[k] = keys[b++] + add;
            }
            keys = merged;
        }
        return keys;
    }
    static int fewestParcels(int n, long[] w, long t) {
        long[] left = sortedKeys(w, 0, n / 2);
        long[] right = sortedKeys(w, n / 2, n);
        int best = -1;
        int i = left.length;
        for (long key : right) {
            long need = (t - key / 64) * 64;
            while (i > 0 && left[i - 1] >= need) i--;  // viz: look
            if (i < left.length && left[i] - need < 64) {
                int used = (int) (left[i] - need + key % 64);
                if (best < 0 || used < best) best = used;
            }
        }
        return best;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        long t = in.nextLong();
        long[] w = new long[n];
        for (int i = 0; i < n; i++) w[i] = in.nextLong();
        System.out.println(fewestParcels(n, w, t));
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
