import java.io.*;
import java.util.*;

public class Main {
    static long[] subsetSums(int[] d, int from, int to) {
        long[] sums = {0};
        for (int p = from; p < to; p++) {
            int size = sums.length;
            long[] merged = new long[size * 2];
            int a = 0, b = 0;
            for (int k = 0; k < merged.length; k++) {
                if (b >= size || (a < size && sums[a] <= sums[b] + d[p])) merged[k] = sums[a++];
                else merged[k] = sums[b++] + d[p];
            }
            sums = merged;
        }
        return sums;
    }
    static long countPlans(int n, long X, long Y, int[] d) {
        long whole = 0;
        for (int x : d) whole += x;
        long[] left = subsetSums(d, 0, n / 2);
        long[] right = subsetSums(d, n / 2, n);
        long[] ways = new long[2];
        long[] targets = {X + Y, X - Y};
        for (int k = 0; k < 2; k++) {
            long target = targets[k];
            if (Math.abs(target) <= whole && (whole + target) % 2 == 0) {
                long need = (whole + target) / 2;
                int low = right.length, high = right.length;
                for (long s : left) {
                    while (low > 0 && right[low - 1] >= need - s) low--;
                    while (high > 0 && right[high - 1] > need - s) high--;
                    ways[k] += high - low;  // viz: look
                }
            }
            long done = ways[k];  // viz: axis
        }
        return ways[0] * ways[1];
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        long X = in.nextLong();
        long Y = in.nextLong();
        int[] d = new int[n];
        for (int i = 0; i < n; i++) d[i] = in.nextInt();
        System.out.println(countPlans(n, X, Y, d));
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
