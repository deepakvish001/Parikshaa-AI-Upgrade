import java.io.*;
import java.util.*;

public class Main {
    static int below(double[] sorted, double x, boolean orEqual) {
        int low = 0, high = sorted.length;
        while (low < high) {
            int mid = (low + high) / 2;
            if (sorted[mid] < x || (orEqual && sorted[mid] == x)) low = mid + 1;
            else high = mid;
        }
        return low;
    }

    static double kthAverage(int n, int L, long k, int[] score) {
        double[] prefix = new double[n + 1];
        double low = 0.0, high = 1001.0;
        while (high - low > 1e-7) {
            double mid = (low + high) / 2;
            long total = 0;
            for (int i = 0; i < n; i++) {
                total += score[i];
                prefix[i + 1] = total - mid * (i + 1);
            }
            double[] sorted = prefix.clone();
            Arrays.sort(sorted);
            int[] fen = new int[n + 2];
            long many = 0;
            for (int j = L; j <= n; j++) {
                for (int p = below(sorted, prefix[j - L], false) + 1; p <= n + 1; p += p & -p) fen[p]++;
                for (int p = below(sorted, prefix[j], true); p > 0; p &= p - 1) many += fen[p];
            }
            if (many >= k) {
                low = mid;  // viz: up
            } else {
                high = mid;  // viz: down
            }
        }
        return low;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), L = in.nextInt();
        long k = in.nextLong();
        int[] score = new int[n];
        for (int i = 0; i < n; i++) score[i] = in.nextInt();
        System.out.println(String.format("%.6f", kthAverage(n, L, k, score)));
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
