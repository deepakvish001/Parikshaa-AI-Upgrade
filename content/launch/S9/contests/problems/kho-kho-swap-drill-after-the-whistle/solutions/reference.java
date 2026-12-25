import java.io.*;
import java.util.*;

public class Main {
    // Return {place after t seconds, seconds stood still}.
    static long[] drillSpot(int n, int p, long t) {
        long start = p % 2 == 1 ? p - 1 : 2L * n - p;
        long end = start + t;
        long step = end % (2L * n);
        long place = step < n ? step + 1 : 2L * n - step;  // viz: jump
        long still = end / n - start / n;
        return new long[] {place, still};
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int q = in.nextInt();
        StringBuilder out = new StringBuilder();
        while (q-- > 0) {
            int p = in.nextInt();
            long t = in.nextLong();
            long[] answer = drillSpot(n, p, t);
            out.append(answer[0]).append(' ').append(answer[1]).append('\n');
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
