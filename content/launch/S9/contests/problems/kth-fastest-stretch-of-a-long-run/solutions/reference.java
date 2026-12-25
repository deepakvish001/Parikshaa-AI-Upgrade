import java.io.*;
import java.util.*;

public class Main {
    static long countPairs(double[] q) {
        int size = q.length;
        double[] other = new double[size];
        long count = 0;
        for (int width = 1; width < size; width *= 2) {
            for (int lo = 0; lo < size; lo += 2 * width) {
                int mid = Math.min(lo + width, size), hi = Math.min(lo + 2 * width, size);
                int i = lo, j = mid, out = lo;
                while (i < mid && j < hi) {
                    if (q[i] < q[j]) {
                        other[out++] = q[i++];
                    } else {
                        count += mid - i;
                        other[out++] = q[j++];
                    }
                }
                while (i < mid) other[out++] = q[i++];
                while (j < hi) other[out++] = q[j++];
            }
            double[] swap = q;
            q = other;
            other = swap;
        }
        return count;
    }

    static double kthPace(int n, int k, int[] d, int[] t) {
        double lo = 0, hi = 1001;
        for (int step = 0; step < 32; step++) {
            double mid = (lo + hi) / 2;
            double[] q = new double[n + 1];
            for (int i = 0; i < n; i++) q[i + 1] = q[i] + (t[i] - mid * d[i]);
            long count = countPairs(q);
            if (count >= k) {  // viz: guess
                hi = mid;
            } else {
                lo = mid;
            }
        }
        return hi;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int k = in.nextInt();
        int[] d = new int[n];
        int[] t = new int[n];
        for (int i = 0; i < n; i++) {
            d[i] = in.nextInt();
            t[i] = in.nextInt();
        }
        System.out.println(String.format("%.6f", kthPace(n, k, d, t)));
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
