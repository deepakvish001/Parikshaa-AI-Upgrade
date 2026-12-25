import java.io.*;
import java.util.*;

public class Main {
    // n wrestlers, k losses put one out, m bouts. Return the champion's losses or -1.
    static long championLosses(long n, long k, long m) {
        long outLosses = (n - 1) * k;  // viz: out
        long lost = m - outLosses;  // viz: rest
        if (lost >= 0 && lost < k) return lost;  // viz: check
        return -1;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int t = in.nextInt();
        StringBuilder sb = new StringBuilder();
        while (t-- > 0) {
            long n = in.nextLong(), k = in.nextLong(), m = in.nextLong();
            sb.append(championLosses(n, k, m)).append('\n');
        }
        System.out.print(sb);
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
