import java.io.*;
import java.util.*;

public class Main {
    static long mostBlood(long[] a, long[] b, int k) {
        long[][] people = new long[a.length][];
        for (int i = 0; i < a.length; i++) people[i] = new long[] {b[i], a[i]};
        Arrays.sort(people, (x, y) -> Long.compare(y[0], x[0]));
        long[] best = new long[k + 1];
        Arrays.fill(best, Long.MIN_VALUE / 4);
        best[0] = 0;
        long top = 0;
        for (long[] p : people) {
            for (int t = k; t > 0; t--) best[t] = Math.max(best[t], best[t - 1] + p[1] - p[0] * (t - 1));
            top = best[k];  // viz: person
        }
        return top;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), k = in.nextInt();
        long[] a = new long[n], b = new long[n];
        for (int i = 0; i < n; i++) {
            a[i] = in.nextLong();
            b[i] = in.nextLong();
        }
        System.out.println(mostBlood(a, b, k));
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
