import java.io.*;
import java.util.*;

public class Main {
    static long upto(long m, int want) {
        long total = m / 3;
        for (long q = m - m % 3; q < m; q++) {
            long p = q, digits = 0;
            while (p != 0) {
                digits += p % 3; p /= 3;  // viz: digit
            }
            if (digits % 3 == want) total++;
        }
        return total;
    }

    // c is 'R', 'G' or 'B'. Return how many of coaches L..R have colour c.
    static long coachCount(long L, long R, char c) {
        int want = "RGB".indexOf(c);
        return upto(R, want) - upto(L - 1, want);
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int t = in.nextInt();
        StringBuilder out = new StringBuilder();
        while (t-- > 0) {
            long L = in.nextLong();
            long R = in.nextLong();
            char c = in.next().charAt(0);
            out.append(coachCount(L, R, c)).append('\n');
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
