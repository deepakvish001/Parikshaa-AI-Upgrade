import java.io.*;
import java.util.*;

public class Main {
    static boolean fits(int[] t, long[] limits) {
        long[][] jobs = new long[t.length][];
        for (int i = 0; i < t.length; i++) jobs[i] = new long[] {limits[i], t[i]};
        Arrays.sort(jobs, (a, b) -> Long.compare(a[0], b[0]));
        long now = 0;
        for (long[] job : jobs) {
            now += job[1];
            if (now > job[0]) return false;
        }
        return true;
    }
    // order i: minutes t[i], promised minute d[i], fine per late minute w[i]
    static long smallestWorstFine(int[] t, int[] d, int[] w) {
        long top = 0, sum = 0;
        for (int i = 0; i < t.length; i++) {
            top = Math.max(top, w[i]);
            sum += t[i];
        }
        long lo = 0, hi = top * sum;
        long[] limits = new long[t.length];
        while (lo < hi) {
            long mid = (lo + hi) / 2;
            for (int i = 0; i < t.length; i++) limits[i] = d[i] + mid / w[i];
            if (fits(t, limits)) hi = mid;  // viz: try
            else lo = mid + 1;
        }
        return lo;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int[] t = new int[n], d = new int[n], w = new int[n];
        for (int i = 0; i < n; i++) {
            t[i] = in.nextInt();
            d[i] = in.nextInt();
            w[i] = in.nextInt();
        }
        System.out.println(smallestWorstFine(t, d, w));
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
