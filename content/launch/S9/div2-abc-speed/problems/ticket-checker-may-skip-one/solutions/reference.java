import java.io.*;
import java.util.*;

public class Main {
    // Return the fewest minutes to check all passengers except at most one.
    static long fastestCheck(long s, long[] coach) {
        if (coach.length == 1) return 0;
        long low1 = Long.MAX_VALUE, low2 = Long.MAX_VALUE, high1 = Long.MIN_VALUE, high2 = Long.MIN_VALUE;
        for (long x : coach) {
            if (x < low1) {
                low2 = low1;
                low1 = x;
            } else if (x < low2) {
                low2 = x;
            }
            if (x > high1) {
                high2 = high1;
                high1 = x;
            } else if (x > high2) {  // viz: seen
                high2 = x;
            }
        }
        return Math.min(walk(s, low2, high1), walk(s, low1, high2));
    }

    static long walk(long s, long left, long right) {
        return right - left + Math.min(Math.abs(s - left), Math.abs(s - right));
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int m = in.nextInt();
        long s = in.nextLong();
        long[] coach = new long[m];
        for (int i = 0; i < m; i++) coach[i] = in.nextLong();
        System.out.println(fastestCheck(s, coach));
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
