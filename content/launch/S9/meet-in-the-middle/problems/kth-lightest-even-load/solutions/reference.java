import java.io.*;
import java.util.*;

public class Main {
    static long[] joinShifted(long[] a, long[] b, long add) {
        long[] out = new long[a.length + b.length];
        int i = 0, j = 0;
        for (int p = 0; p < out.length; p++) {
            if (j >= b.length || (i < a.length && a[i] <= b[j] + add)) out[p] = a[i++];
            else out[p] = b[j++] + add;
        }
        return out;
    }

    // sorted sums of one half: index 0 has an even count of parcels, index 1 an odd count
    static long[][] paritySums(long[] w, int from, int to) {
        long[][] sums = {{0}, {}};
        for (int p = from; p < to; p++) {
            sums = new long[][] {joinShifted(sums[0], sums[1], w[p]), joinShifted(sums[1], sums[0], w[p])};
        }
        return sums;
    }
    static long kthLoad(int n, long k, long[] w) {
        long[][] left = paritySums(w, 0, n / 2);
        long[][] right = paritySums(w, n / 2, n);
        long lo = 0, hi = 0;
        for (long x : w) hi += x;
        while (lo < hi) {
            long mid = (lo + hi) / 2;
            long count = 0;
            for (int parity = 0; parity < 2; parity++) {
                long[] other = right[parity];
                int j = other.length;
                for (long s : left[parity]) {
                    while (j > 0 && s + other[j - 1] > mid) j--;
                    count += j;
                }
            }
            if (count >= k) {  // viz: guess
                hi = mid;
            } else {
                lo = mid + 1;
            }
        }
        return lo;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        long k = in.nextLong();
        long[] w = new long[n];
        for (int i = 0; i < n; i++) w[i] = in.nextLong();
        System.out.println(kthLoad(n, k, w));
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
