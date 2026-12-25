import java.io.*;
import java.util.*;

public class Main {
    static long minRaids(long x, long y, long k) {
        long a = (x + k - 1) / k;  // viz: ours
        long b = (y + k - 1) / k;  // viz: theirs
        return Math.max(0, Math.max(2 * a - 1, 2 * b));
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int t = in.nextInt();
        StringBuilder out = new StringBuilder();
        while (t-- > 0) {
            long x = in.nextLong(), y = in.nextLong(), k = in.nextLong();
            out.append(minRaids(x, y, k)).append('\n');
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
