import java.io.*;
import java.util.*;

public class Main {
    static long[] simplest(long a, long b, long c, long d, boolean lowIn, boolean highIn) {
        long t = a / b + (lowIn && a % b == 0 ? 0 : 1);
        if (t * d < c || (highIn && t * d == c)) return new long[] {t, 1};
        long whole = t - 1;
        long[] r = simplest(d, c - whole * d, b, a - whole * b, highIn, lowIn);  // viz: turn
        return new long[] {whole * r[0] + r[1], r[0]};
    }
    // Return {n, m}.
    static long[] fewestTrials(int k, long p) {
        if (p == 0) return new long[] {1, 0};
        long whole = 2;
        for (int i = 0; i < k; i++) whole *= 10;
        long[] r = simplest(2 * p - 1, whole, 2 * p + 1, whole, true, false);
        return new long[] {r[1], r[0]};
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int q = in.nextInt();
        StringBuilder out = new StringBuilder();
        while (q-- > 0) {
            int k = in.nextInt();
            long p = in.nextLong();
            long[] r = fewestTrials(k, p);
            out.append(r[0]).append(' ').append(r[1]).append('\n');
        }
        System.out.print(out);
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
