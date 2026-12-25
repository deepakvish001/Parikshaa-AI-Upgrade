import java.io.*;
import java.util.*;

public class Main {
    // Return the mark after n seconds.
    static long trolleyMark(long x, long n) {
        long v = x + (x % 2 == 0 ? 4 : -4) * (n / 4);
        for (long i = n - n % 4 + 1; i <= n; i++) {
            v = v % 2 == 0 ? v + i * i : v - i * i;  // viz: tail
        }
        return v;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int t = in.nextInt();
        StringBuilder out = new StringBuilder();
        while (t-- > 0) {
            long x = in.nextLong();
            long n = in.nextLong();
            out.append(trolleyMark(x, n)).append('\n');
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
