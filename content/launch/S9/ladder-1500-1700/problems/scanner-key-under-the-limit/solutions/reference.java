import java.io.*;
import java.util.*;

public class Main {
    // Return {key, total} for the best key from 0 to m.
    static long[] bestKey(int n, int m, int[] a) {
        long[] gain = new long[30];
        long base = 0;
        for (int v : a) base += v;
        for (int bit = 0; bit < 30; bit++) {
            long ones = 0;
            for (int v : a) ones += v >> bit & 1;
            gain[bit] = (n - 2 * ones) * (1L << bit);
        }
        int key = m;
        long best = value(base, gain, m);
        for (int drop = 0; drop < 30; drop++) {
            if ((m >> drop & 1) == 0) continue;
            int x = (m >> (drop + 1)) << (drop + 1);
            for (int b = 0; b < drop; b++)
                if (gain[b] > 0) x |= 1 << b;
            long total = value(base, gain, x);
            if (total > best || (total == best && x < key)) {  // viz: try
                key = x;
                best = total;
            }
        }
        return new long[] {key, best};
    }
    static long value(long base, long[] gain, int x) {
        long total = base;
        for (int b = 0; b < 30; b++)
            if ((x >> b & 1) == 1) total += gain[b];
        return total;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int m = in.nextInt();
        int[] a = new int[n];
        for (int i = 0; i < n; i++) a[i] = in.nextInt();
        long[] answer = bestKey(n, m, a);
        System.out.println(answer[0] + " " + answer[1]);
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
