import java.io.*;
import java.util.*;

public class Main {
    // Return the first minute at which both arrive, or -1.
    static long firstTogether(long s1, long p1, long s2, long p2) {
        long start = Math.max(s1, s2);
        long minute = s1 + (start - s1 + p1 - 1) / p1 * p1;
        for (int i = 0; i < p2; i++) {
            if ((minute - s2) % p2 == 0) {  // viz: try
                return minute;
            }
            minute += p1;
        }
        return -1;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int t = in.nextInt();
        StringBuilder out = new StringBuilder();
        while (t-- > 0) {
            long s1 = in.nextLong();
            long p1 = in.nextLong();
            long s2 = in.nextLong();
            long p2 = in.nextLong();
            out.append(firstTogether(s1, p1, s2, p2)).append('\n');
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
