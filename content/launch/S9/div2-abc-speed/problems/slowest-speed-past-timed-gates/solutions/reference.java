import java.io.*;
import java.util.*;

public class Main {
    // Return the smallest whole speed that finishes by minute H, or -1.
    static long minSpeed(long H, long[] d, long[] p) {
        long low = 1, high = 1000000001L;
        while (low < high) {
            long v = (low + high) / 2;
            long t = 0;
            for (int i = 0; i < d.length; i++) {
                t = (t + p[i] - 1) / p[i] * p[i] + (d[i] + v - 1) / v;
                if (t > H) break;
            }
            if (t <= H) high = v;  // viz: check
            else low = v + 1;
        }
        return low <= 1000000000L ? low : -1;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        long H = in.nextLong();
        long[] d = new long[n], p = new long[n];
        for (int i = 0; i < n; i++) d[i] = in.nextLong();
        for (int i = 0; i < n; i++) p[i] = in.nextLong();
        System.out.println(minSpeed(H, d, p));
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
