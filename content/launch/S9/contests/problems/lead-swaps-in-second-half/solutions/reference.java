import java.io.*;
import java.util.*;

public class Main {
    static long maxSwaps(long p, long q, long a, long b) {
        long u = a - p, v = b - p;
        long odd = Math.min(v, u + 1);  // viz: odd
        if (odd % 2 == 0) odd--;
        long even = Math.min(u, v + 1);  // viz: even
        if (even % 2 != 0) even--;
        return Math.max(0, Math.max(odd, even));
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int t = in.nextInt();
        StringBuilder out = new StringBuilder();
        while (t-- > 0) {
            long p = in.nextLong(), q = in.nextLong(), a = in.nextLong(), b = in.nextLong();
            out.append(maxSwaps(p, q, a, b)).append('\n');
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
